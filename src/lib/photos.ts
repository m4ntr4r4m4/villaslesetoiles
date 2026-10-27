import { PHOTOS, type Photo } from "@/content/photos.generated";

export const photosOf = (key: string): Photo[] => PHOTOS[key] ?? [];

/** `index` is 1-based, matching the numbering on the contact sheets. */
export const photoAt = (key: string, index: number): Photo | undefined =>
  photosOf(key)[index - 1];

export type { Photo };
