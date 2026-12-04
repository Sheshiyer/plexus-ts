import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import AssistantMessageList, { formatAssistantAttribution } from '../../src/renderer/components/AssistantMessageList';

describe('Clio requested-vs-resolved Phloem attribution UI', () => {
  it('renders distinct requested combo and resolved provider/model when attribution headers are present', () => {
    const html = renderToStaticMarkup(
      <AssistantMessageList
        messages={[{
          id: 'm1',
          role: 'assistant',
          content: 'Streamed reply',
          createdAt: '2026-12-04T10:00:00.000Z',
          status: 'done',
          attribution: {
            requestedModel: 'te-build',
            lane: 'noesis-build',
            resolvedProvider: 'kimi',
            resolvedModel: 'moonshotai/Kimi-K3',
            routingDecision: 'priority:kimi:115ms',
          },
        }]}
      />,
    );

    expect(html).toContain('Combo: noesis-build · Resolved: kimi / moonshotai/Kimi-K3');
    expect(html).toContain('title="priority:kimi:115ms"');
  });

  it('shows Resolved: unverified instead of fabricating provider attribution when headers are absent', () => {
    const html = renderToStaticMarkup(
      <AssistantMessageList
        messages={[
          {
            id: 'm1',
            role: 'user',
            content: 'hello',
            createdAt: '2026-12-04T10:00:00.000Z',
            attribution: { requestedModel: 'te-fast' },
          },
          {
            id: 'm2',
            role: 'assistant',
            content: 'Reply without resolved headers',
            createdAt: '2026-12-04T10:00:01.000Z',
            status: 'done',
            attribution: { requestedModel: 'te-fast' },
          },
        ]}
      />,
    );

    expect(html).toContain('Combo: te-fast · Resolved: unverified');
    expect(formatAssistantAttribution(null)).toBeNull();
  });
});
