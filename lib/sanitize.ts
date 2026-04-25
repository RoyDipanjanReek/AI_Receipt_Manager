import sanitizeHtml from "sanitize-html";

export function sanitizeText(value: string) {
  return sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} }).trim();
}

export function sanitizeOptionalText(value?: string | null) {
  if (!value) return null;
  const sanitized = sanitizeText(value);
  return sanitized.length > 0 ? sanitized : null;
}
