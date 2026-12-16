// @vitest-environment-options { "url": "https://www.youtube-nocookie.com/page" }
/**
 * Audit ZLN-M1: a frame on the page's own origin is never rendered (with `allow-scripts allow-same-origin` it could
 * remove its own sandbox); the editor and the read-only view show a link card instead.
 */
import { describe, expect, it } from 'vitest';
import { parseEmbedProviders } from '../src/embed/providers';
import { embedDom } from '../src/nodes/embed';
import { defaultRuntime } from '../src/runtime';

const OWN = { name: 'files', match: '^https://www\\.youtube-nocookie\\.com/f/([\\w-]{1,40})', id: '[\\w-]{1,40}', template: 'https://www.youtube-nocookie.com/files/{id}/raw', title: 'File' };
const OTHER = { ...OWN, name: 'other', template: 'https://viewer.example.com/files/{id}' };

describe('embeds on the page origin', () => {
  it('renders a link card and no frame for a template on location.origin', () => {
    const runtime = { ...defaultRuntime(), embeds: parseEmbedProviders([OWN, OTHER]) };
    const own = embedDom(runtime, 'files', 'report-1');
    expect(own.querySelector('iframe')).toBeNull();
    const link = own.querySelector<HTMLAnchorElement>('.nowo-milkdown-embed__placeholder a')!;
    expect(link.href).toBe('https://www.youtube-nocookie.com/files/report-1/raw');
    expect(link.rel).toBe('noopener noreferrer');
    expect(link.target).toBe('_blank');
    expect(link.textContent).toBe('https://www.youtube-nocookie.com/files/report-1/raw');

    const other = embedDom(runtime, 'other', 'report-1');
    expect(other.querySelector('iframe')?.getAttribute('src')).toBe('https://viewer.example.com/files/report-1');
  });
});
