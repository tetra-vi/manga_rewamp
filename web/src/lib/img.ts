import type { ImageMetadata } from 'astro';

const photos = import.meta.glob<ImageMetadata>('../assets/photos/*.{jpg,png}', { eager: true, import: 'default' });
const team = import.meta.glob<ImageMetadata>('../assets/team/*.{jpg,png}', { eager: true, import: 'default' });

function find(map: Record<string, ImageMetadata>, name: string): ImageMetadata {
  const key = Object.keys(map).find((k) => k.split('/').pop()!.replace(/\.\w+$/, '') === name);
  if (!key) throw new Error(`Image not found: ${name}`);
  return map[key];
}

export const photo = (name: string) => find(photos, name);
export const portrait = (name: string) => find(team, name);
