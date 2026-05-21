import { slugify } from './slugfy';

export function createSlugFromText(text: string) {
  return slugify(text);
}
