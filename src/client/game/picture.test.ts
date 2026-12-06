import { describe, expect, it } from 'vitest';
import { COMMUNITY } from '../../shared/config';
import { pictureForms, type Capture, type PictureType } from './picture';

/**
 * A pretend browser: a data URL of `type` whose length a table gives by size and quality.
 * `webp: false` answers PNG for WebP, as iOS Safari does (it has no WebP encoder).
 */
function browser(
  lengths: (type: PictureType, quality: number, width: number) => number,
  webp: boolean
) {
  const made: { type: string; quality: number; width: number }[] = [];
  const capture: Capture = (type, quality, size) => {
    const answered = type === 'image/webp' && !webp ? 'image/png' : type;
    const length =
      answered === 'image/png' ? 400_000 : lengths(type, quality, size.width);
    made.push({ type: answered, quality, width: size.width });
    const head = `data:${answered};base64,`;
    return head + 'A'.repeat(Math.max(0, length - head.length));
  };
  return { capture, made };
}

/** JPEG lengths measured on Dec 6 for #12 Hush Meeting (desktop Chrome, JPEG forced). */
const CHROME_JPEG: Record<number, Record<number, number>> = {
  1080: {
    0.82: 33_171,
    0.72: 25_999,
    0.62: 22_107,
    0.52: 19_359,
    0.42: 17_000,
  },
  720: { 0.82: 20_079, 0.72: 15_671, 0.62: 13_403, 0.52: 11_855, 0.42: 10_500 },
};

const lowest = Math.min(...COMMUNITY.pictureQualities);
const chrome = (_type: PictureType, quality: number, width: number) =>
  CHROME_JPEG[width]?.[quality] ??
  // Below the measured steps a JPEG keeps shrinking by about a tenth a step.
  Math.round((CHROME_JPEG[width]?.[0.42] ?? 20_000) * (quality / 0.42) ** 0.6);

// Dec 6: Petal Crossing, published from Maulik's iPhone, went out with no picture and no log
// line. iOS Safari cannot make WebP, so the snapshot spent two big PNG encodes before its JPEG
// steps and took more than Publish's 4 s wait; Safari's JPEGs are also larger than the
// Chrome-measured limits allow.
describe('the card picture on a phone without WebP (Dec 6)', () => {
  it('never spends an encode on WebP when the browser cannot make it', () => {
    const { capture, made } = browser(chrome, false);
    pictureForms(capture, false);
    expect(made.filter((one) => one.type !== 'image/jpeg')).toEqual([]);
  });

  it('sends the JPEG forms that fit, as in Chrome', () => {
    const { capture } = browser(chrome, false);
    const forms = pictureForms(capture, false);
    expect(forms.map((form) => form.length)).toEqual([19_359, 11_855]);
    expect(forms.every((form) => form.startsWith('data:image/jpeg'))).toBe(
      true
    );
  });

  it('a Safari encoder whose JPEGs never fit still sends the smallest picture it made', () => {
    // Every JPEG twice Chrome's size: none fits either limit at any quality.
    const { capture } = browser(
      (type, quality, width) => 2 * chrome(type, quality, width),
      false
    );
    const forms = pictureForms(capture, false);
    expect(forms).toHaveLength(1);
    expect(forms[0]?.startsWith('data:image/jpeg')).toBe(true);
    expect(forms[0]?.length).toBe(2 * chrome('image/jpeg', lowest, 720));
  });

  it('where WebP works, WebP is still tried first', () => {
    const { capture, made } = browser(
      (type, quality, width) =>
        type === 'image/webp'
          ? 14_000 * (width / 1080)
          : chrome(type, quality, width),
      true
    );
    const forms = pictureForms(capture, true);
    expect(forms.every((form) => form.startsWith('data:image/webp'))).toBe(
      true
    );
    expect(made.every((one) => one.type === 'image/webp')).toBe(true);
  });

  it("Publish waits long enough for an iPhone's picture (5-6 s on a Mac with JPEG only)", () => {
    expect(COMMUNITY.pictureWaitMs).toBeGreaterThanOrEqual(10_000);
  });
});
