import { app, BrowserWindow } from 'electron';
import { spawnSync } from 'node:child_process';
import electronUpdater from 'electron-updater';
import type { ProgressInfo, UpdateInfo } from 'electron-updater';
import type { UpdateStatus, UpdateState } from '../shared/types.js';
import { sanitizedChildProcessEnv } from './child-process-environment.js';

const DEFAULT_CHANNEL = 'latest';
const DEFAULT_FEED_URL = 'https://pub-a25dc91980924ba09b031c07d6812e53.r2.dev/plexus';
const DEFAULT_INITIAL_CHECK_DELAY_MS = 10_000;
const DEFAULT_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000;
const ALLOWED_UPDATE_CHANNELS = new Set(['latest', 'beta', 'canary']);

export interface UpdateFeedValidationOptions {
  allowCustomHttpsFeed?: boolean;
}

export interface AutoUpdateInitOptions {
  beforeInstall?: () => void | Promise<void>;
  initialCheckDelayMs?: number;
  checkIntervalMs?: number;
}

let mainWindow: BrowserWindow | null = null;
let initialized = false;
let lastUpdateInfo: UpdateInfo | null = null;
let updater: typeof electronUpdater.autoUpdater | null = null;
let trustedSignature: boolean | null = null;
let beforeInstall: AutoUpdateInitOptions['beforeInstall'];
let initialCheckTimer: ReturnType<typeof setTimeout> | null = null;
let periodicCheckTimer: ReturnType<typeof setInterval> | null = null;
let checkInFlight: Promise<UpdateStatus> | null = null;
let installInFlight: Promise<UpdateStatus> | null = null;
let installScheduled = false;
let installTimer: ReturnType<typeof setTimeout> | null = null;

let status: UpdateStatus = makeStatus('idle', {
  message: 'Update service has not initialized yet.',
});

function now() {
  return new Date().toISOString();
}

export function normalizeUpdateChannel(value?: string): string {
  const channel = value?.trim().toLowerCase() || DEFAULT_CHANNEL;
  if (!ALLOWED_UPDATE_CHANNELS.has(channel)) {
    throw new Error(`Update channel must be one of: ${[...ALLOWED_UPDATE_CHANNELS].join(', ')}.`);
  }
  return channel;
}

export function normalizeUpdateFeedUrl(
  value?: string,
  options: UpdateFeedValidationOptions = {},
): string {
  const raw = value?.trim() || DEFAULT_FEED_URL;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error('Update feed URL is invalid.');
  }
  if (parsed.protocol !== 'https:') throw new Error('Update feed URL must use HTTPS.');
  if (parsed.username || parsed.password) throw new Error('Update feed URL must not include credentials.');
  if (parsed.search || parsed.hash) throw new Error('Update feed URL must not include a query or fragment.');

  const normalized = parsed.href.replace(/\/+$/, '');
  if (normalized !== DEFAULT_FEED_URL && !options.allowCustomHttpsFeed) {
    throw new Error(`Update feed must use the pinned production endpoint ${DEFAULT_FEED_URL}.`);
  }
  return normalized;
}

function customFeedAllowed() {
  const explicitOptIn = process.env.PLEXUS_ALLOW_CUSTOM_UPDATE_FEED === '1';
  const testMode = !app.isPackaged || process.env.PLEXUS_FORCE_UPDATE_CHECK === '1';
  return explicitOptIn && testMode;
}

function updateChannel() {
  try {
    return normalizeUpdateChannel(process.env.PLEXUS_UPDATE_CHANNEL);
  } catch {
    return DEFAULT_CHANNEL;
  }
}

function hasTrustedDistributionSignature() {
  if (process.platform !== 'darwin') return false;
  if (trustedSignature !== null) return trustedSignature;

  const result = spawnSync('/usr/bin/codesign', ['-dv', '--verbose=4', process.execPath], {
    encoding: 'utf8',
    env: sanitizedChildProcessEnv(),
  });
  const output = `${result.stdout || ''}\n${result.stderr || ''}`;
  trustedSignature = result.status === 0
    && !/Signature=adhoc/i.test(output)
    && /TeamIdentifier=(?!not set)[A-Z0-9]+/i.test(output);
  return trustedSignature;
}

function updatesEnabled() {
  // Team-of-5 release policy: in-app OTA polling is retired by default in favor of signed GitHub Release DMGs.
  if (process.env.PLEXUS_FORCE_UPDATE_CHECK === '1') return true;
  if (process.env.PLEXUS_ENABLE_OTA_UPDATES !== '1') return false;
  return app.isPackaged && hasTrustedDistributionSignature();
}

function getAutoUpdater() {
  if (!updater) updater = electronUpdater.autoUpdater;
  return updater;
}

function safeGetFeedUrl() {
  try {
    if (!updater) return undefined;
    const feedUrl = updater.getFeedURL() || undefined;
    if (!feedUrl || /deprecated/i.test(feedUrl)) return undefined;
    return feedUrl;
  } catch {
    return undefined;
  }
}

function currentFeedUrl() {
  return safeGetFeedUrl() || DEFAULT_FEED_URL;
}

function flagsFor(state: UpdateState) {
  const enabled = updatesEnabled();
  return {
    canCheck: enabled && (state === 'idle' || state === 'not-available' || state === 'error'),
    canDownload: enabled && state === 'available',
    canInstall: enabled && state === 'downloaded',
  };
}

function automaticCheckDelay(value: number | undefined, fallback: number) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : fallback;
}

function unrefTimer(timer: ReturnType<typeof setTimeout> | ReturnType<typeof setInterval>) {
  timer.unref?.();
}

function runAutomaticCheck() {
  if (!status.canCheck) return;
  void checkForUpdates();
}

function startAutomaticUpdateChecks(options: AutoUpdateInitOptions) {
  if (initialCheckTimer || periodicCheckTimer || !status.canCheck) return;

  const initialDelayMs = automaticCheckDelay(
    options.initialCheckDelayMs,
    DEFAULT_INITIAL_CHECK_DELAY_MS,
  );
  const intervalMs = automaticCheckDelay(
    options.checkIntervalMs,
    DEFAULT_CHECK_INTERVAL_MS,
  );

  initialCheckTimer = setTimeout(() => {
    initialCheckTimer = null;
    runAutomaticCheck();
    periodicCheckTimer = setInterval(runAutomaticCheck, intervalMs);
    unrefTimer(periodicCheckTimer);
  }, initialDelayMs);
  unrefTimer(initialCheckTimer);
}

function makeStatus(state: UpdateState, patch: Partial<UpdateStatus> = {}): UpdateStatus {
  const next: UpdateStatus = {
    state,
    currentVersion: app.getVersion(),
    channel: updateChannel(),
    feedUrl: currentFeedUrl(),
    updatedAt: now(),
    message: patch.message,
    ...patch,
    ...flagsFor(state),
  };
  return next;
}

function publish(state: UpdateState, patch: Partial<UpdateStatus> = {}) {
  status = makeStatus(state, patch);
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('updates:status', status);
  }
  return status;
}

function publishUpdaterError(error: unknown) {
  const installing = installScheduled || status.state === 'installing';
  if (installing) {
    installScheduled = false;
    if (installTimer) clearTimeout(installTimer);
    installTimer = null;
  }
  return publish('error', {
    ...infoPatch(lastUpdateInfo),
    error: error instanceof Error ? error.message : String(error),
    message: installing
      ? 'Update installation failed. Plexus is still open. Check for updates to retry.'
      : 'Update check failed.',
  });
}

function infoPatch(info?: UpdateInfo | null): Partial<UpdateStatus> {
  if (!info) return {};
  return {
    availableVersion: info.version,
    releaseDate: info.releaseDate,
  };
}

function configureUpdater() {
  if (initialized) return;
  initialized = true;

  if (process.platform !== 'darwin') {
    publish('disabled', {
      message: 'Automatic updates are currently available only for the signed macOS arm64 release.',
    });
    return;
  }

  if (!updatesEnabled()) {
    publish('disabled', {
      message: 'In-app OTA updates are retired; install signed macOS DMGs from GitHub Releases.',
    });
    return;
  }

  let channel: string;
  let feedUrl: string;
  try {
    channel = normalizeUpdateChannel(process.env.PLEXUS_UPDATE_CHANNEL);
    feedUrl = normalizeUpdateFeedUrl(process.env.PLEXUS_UPDATE_FEED_URL, {
      allowCustomHttpsFeed: customFeedAllowed(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    publish('disabled', {
      error: message,
      message: 'Update configuration was rejected.',
    });
    return;
  }
  const autoUpdater = getAutoUpdater();

  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = false;
  autoUpdater.channel = channel;
  autoUpdater.allowPrerelease = channel !== DEFAULT_CHANNEL;
  // electron-updater's channel setter enables downgrades; rollback remains explicit.
  autoUpdater.allowDowngrade = false;
  autoUpdater.forceDevUpdateConfig = process.env.PLEXUS_FORCE_UPDATE_CHECK === '1';
  autoUpdater.logger = {
    info: (...args: unknown[]) => console.info('[updates]', ...args),
    warn: (...args: unknown[]) => console.warn('[updates]', ...args),
    error: (...args: unknown[]) => console.error('[updates]', ...args),
  };

  autoUpdater.setFeedURL({ provider: 'generic', url: feedUrl, channel });

  autoUpdater.on('checking-for-update', () => {
    publish('checking', { message: 'Checking update feed.' });
  });

  autoUpdater.on('update-available', (info) => {
    lastUpdateInfo = info;
    publish('available', {
      ...infoPatch(info),
      message: `Version ${info.version} is available.`,
    });
  });

  autoUpdater.on('update-not-available', (info) => {
    lastUpdateInfo = info;
    publish('not-available', {
      ...infoPatch(info),
      message: 'Plexus is up to date.',
    });
  });

  autoUpdater.on('download-progress', (progress: ProgressInfo) => {
    publish('downloading', {
      ...infoPatch(lastUpdateInfo),
      percent: progress.percent,
      transferredBytes: progress.transferred,
      totalBytes: progress.total,
      message: `Downloading update ${Math.max(0, Math.min(100, Math.round(progress.percent)))}%.`,
    });
  });

  autoUpdater.on('update-downloaded', (info) => {
    lastUpdateInfo = info;
    installScheduled = false;
    publish('downloaded', {
      ...infoPatch(info),
      percent: 100,
      message: `Version ${info.version} is ready to install.`,
    });
  });

  autoUpdater.on('error', (err) => {
    publishUpdaterError(err);
  });

  publish('idle', {
    message: 'Ready to check for updates.',
  });
}

export function initAutoUpdates(window: BrowserWindow, options: AutoUpdateInitOptions = {}) {
  mainWindow = window;
  beforeInstall = options.beforeInstall;
  configureUpdater();
  startAutomaticUpdateChecks(options);
  return status;
}

export function stopAutomaticUpdateChecks() {
  if (initialCheckTimer) clearTimeout(initialCheckTimer);
  if (periodicCheckTimer) clearInterval(periodicCheckTimer);
  initialCheckTimer = null;
  periodicCheckTimer = null;
}

export function getUpdateStatus() {
  return status;
}

export function checkForUpdates(): Promise<UpdateStatus> {
  configureUpdater();
  if (checkInFlight) return checkInFlight;
  if (!status.canCheck) return Promise.resolve(status);

  checkInFlight = (async () => {
    try {
      const result = await getAutoUpdater().checkForUpdates();
      if (result?.updateInfo) {
        lastUpdateInfo = result.updateInfo;
      }
      return status;
    } catch (err: any) {
      return publish('error', {
        ...infoPatch(lastUpdateInfo),
        error: err.message || String(err),
        message: 'Update check failed.',
      });
    } finally {
      checkInFlight = null;
    }
  })();
  return checkInFlight;
}

export async function downloadUpdate() {
  configureUpdater();
  if (!status.canDownload) return status;

  publish('downloading', {
    ...infoPatch(lastUpdateInfo),
    percent: 0,
    message: 'Starting update download.',
  });

  try {
    await getAutoUpdater().downloadUpdate();
    return status;
  } catch (err: any) {
    return publish('error', {
      ...infoPatch(lastUpdateInfo),
      error: err.message || String(err),
      message: 'Update download failed.',
    });
  }
}

export function installUpdateAndRestart(): Promise<UpdateStatus> {
  configureUpdater();
  if (installScheduled) return Promise.resolve(status);
  if (installInFlight) return installInFlight;
  if (!status.canInstall) return Promise.resolve(status);

  installInFlight = (async () => {
    try {
      await beforeInstall?.();
    } catch (err) {
      return publish('downloaded', {
        ...infoPatch(lastUpdateInfo),
        percent: 100,
        error: err instanceof Error ? err.message : String(err),
        message: 'Plexus could not safely prepare to install the update. Resolve the issue and try again.',
      });
    }

    installScheduled = true;
    const nextStatus = publish('installing', {
      ...infoPatch(lastUpdateInfo),
      percent: 100,
      message: 'Installing update and restarting Plexus.',
    });

    installTimer = setTimeout(() => {
      installTimer = null;
      try {
        getAutoUpdater().quitAndInstall(false, true);
      } catch (error) {
        publishUpdaterError(error);
      }
    }, 250);
    return nextStatus;
  })().finally(() => {
    installInFlight = null;
  });
  return installInFlight;
}
