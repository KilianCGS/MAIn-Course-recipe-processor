export function normalizeText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
