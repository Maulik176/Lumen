/**
 * Phase 4: which forms of the island's card picture a publish sends. The capture itself (a 3D
 * render read as a data URL) is passed in, so this choice is tested without a browser.
 */
import { COMMUNITY } from '../../shared/config';

export type PictureType = 'image/webp' | 'image/jpeg';
export type PictureSize = { width: number; height: number };
/** Renders the island and reads it as a data URL of `type` (a browser may answer another type). */
export type Capture = (
  type: PictureType,
  quality: number,
  size: PictureSize
) => string;

/** The picture's two forms: the card's size under the target, and a smaller backup. */
const FORMS: readonly { size: PictureSize; limit: number }[] = [
  {
    size: { width: COMMUNITY.pictureWidth, height: COMMUNITY.pictureHeight },
    limit: COMMUNITY.pictureTargetChars,
  },
  {
    size: {
      width: COMMUNITY.pictureBackupWidth,
      height: COMMUNITY.pictureBackupHeight,
    },
    limit: COMMUNITY.pictureBackupChars,
  },
];

/**
 * The forms to send, best first. WebP where the browser can make it (the form Reddit took on
 * Nov 20), JPEG otherwise (an iPhone's, taken on Nov 26); each the best quality that fits the
 * size Reddit has accepted. Dec 6: a browser without WebP (iOS Safari) never tries it, since each
 * try cost a large PNG encode; and when no form fits, the smallest picture made is sent rather
 * than nothing (the server still tries it, and publishes without a picture if Reddit refuses).
 */
export function pictureForms(capture: Capture, webp: boolean): string[] {
  const types: readonly PictureType[] = webp
    ? ['image/webp', 'image/jpeg']
    : ['image/jpeg'];
  // The smallest picture made, kept in an object so the closure's writes are seen below.
  const smallest: { picture: string | null } = { picture: null };
  const fit = (size: PictureSize, limit: number): string | null => {
    for (const type of types)
      for (const quality of COMMUNITY.pictureQualities) {
        const picture = capture(type, quality, size);
        // A browser that cannot make this type answers with another one: try the next type.
        if (!picture.startsWith(`data:${type};base64,`)) break;
        if (
          smallest.picture === null ||
          picture.length < smallest.picture.length
        )
          smallest.picture = picture;
        if (picture.length <= limit) return picture;
      }
    return null;
  };
  const forms = FORMS.map(({ size, limit }) => fit(size, limit)).filter(
    (form): form is string => form !== null
  );
  if (forms.length > 0) return forms;
  const last = smallest.picture;
  return last !== null && last.length <= COMMUNITY.pictureMaxChars
    ? [last]
    : [];
}

/** Can this browser make WebP? iOS Safari answers PNG instead. Asked of a 1x1 canvas, once. */
export function canMakeWebp(probe: () => string): boolean {
  try {
    return probe().startsWith('data:image/webp');
  } catch {
    return false;
  }
}
