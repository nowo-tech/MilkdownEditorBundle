import { expect, test, type Page } from '@playwright/test';
import { caretAtEnd, editable, openDemo, seriousViolations, violations, watch } from './helpers';

/** 1.20 (ME-EMBEDS): the demo's `wiki` profile has one example provider (youtube-nocookie). */
const URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

/** Pastes plain text at the caret, as the clipboard would. */
async function paste(page: Page, text: string): Promise<void> {
  await editable(page).evaluate((el, value) => {
    const data = new DataTransfer();
    data.setData('text/plain', value);
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  }, text);
}

test.describe('Embeds (ME-EMBEDS)', () => {
  test('a pasted provider URL offers Embed / Keep as link; Embed renders a sandboxed lazy frame', async ({ page }) => {
    await watch(page);
    await openDemo(page);
    await caretAtEnd(page);
    await page.keyboard.press('Enter');
    await paste(page, URL);

    const chooser = page.getByRole('dialog', { name: 'Embed this link?' });
    await expect(chooser).toBeVisible();
    await expect(chooser.getByRole('button', { name: 'Embed', exact: true })).toBeFocused();
    expect(await seriousViolations(page, '.nowo-milkdown-embed-dialog')).toEqual([]);
    await chooser.getByRole('button', { name: 'Embed', exact: true }).click();
    await expect(chooser).toBeHidden();

    const frame = page.locator('.nowo-milkdown .nowo-milkdown-embed iframe');
    await expect(frame).toHaveCount(1);
    await expect(frame).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
    await expect(frame).toHaveAttribute('sandbox', 'allow-scripts allow-same-origin allow-presentation');
    await expect(frame).toHaveAttribute('referrerpolicy', 'no-referrer');
    await expect(frame).toHaveAttribute('loading', 'lazy');
    await expect(frame).toHaveAttribute('title', 'Video');
    await expect(frame).toHaveAttribute('allow', 'fullscreen');
    expect(await frame.evaluate((f) => f.hasAttribute('style'))).toBe(false);
    // The aspect-ratio box comes from a class.
    const box = page.locator('.nowo-milkdown-embed--16-9 .nowo-milkdown-embed__box');
    expect(await box.evaluate((b) => getComputedStyle(b).aspectRatio)).toBe('16 / 9');

    // The field holds provider and id only (it is synced after a short debounce).
    const field = page.locator('.nowo-milkdown textarea').first();
    await expect.poll(() => field.inputValue()).toContain('::embed{provider=youtube id=dQw4w9WgXcQ}');
    expect(await field.inputValue()).not.toContain('youtube-nocookie');
    expect((await violations(page)).filter((v) => v.directive === 'frame-src')).toEqual([]);
  });

  test('Keep as link (keyboard) leaves the link; another URL stays a link without a chooser', async ({ page }) => {
    await openDemo(page);
    await caretAtEnd(page);
    await page.keyboard.press('Enter');
    await paste(page, URL);
    const chooser = page.getByRole('dialog', { name: 'Embed this link?' });
    await expect(chooser).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(chooser.getByRole('button', { name: 'Keep as link' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(chooser).toBeHidden();
    await expect(page.locator('.nowo-milkdown .nowo-milkdown-embed')).toHaveCount(0);
    await expect(editable(page).locator(`a[href="${URL}"]`)).toHaveCount(1);

    await page.keyboard.press('Enter');
    await paste(page, 'https://example.com/watch?v=dQw4w9WgXcQ');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('/embed asks for a URL and refuses one no provider reads', async ({ page }) => {
    await openDemo(page);
    await caretAtEnd(page);
    await page.keyboard.press('Enter');
    await page.keyboard.type('/embed');
    await expect(page.getByRole('option', { name: 'Embed…' })).toBeVisible();
    await page.keyboard.press('Enter');
    const prompt = page.getByRole('dialog', { name: 'Embed content' });
    await expect(prompt).toBeVisible();
    const field = prompt.getByRole('textbox', { name: 'Link to embed' });
    await expect(field).toBeFocused();
    await field.fill('https://evil.example.com/x');
    await prompt.getByRole('button', { name: 'Embed', exact: true }).click();
    await expect(prompt.getByText('This link cannot be embedded. Accepted: Video.')).toBeVisible();
    await field.fill(URL);
    await prompt.getByRole('button', { name: 'Embed', exact: true }).click();
    await expect(prompt).toBeHidden();
    await expect(page.locator('.nowo-milkdown .nowo-milkdown-embed iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ');
  });
});
