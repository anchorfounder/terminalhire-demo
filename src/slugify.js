// Convert an arbitrary string into a URL-safe slug.
export function slugify(input, separator = '-') {
  const escapedSeparator = escapeRegExp(separator);

  return String(input)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, separator)
    .replace(new RegExp(`^${escapedSeparator}+|${escapedSeparator}+$`, 'g'), '');
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
