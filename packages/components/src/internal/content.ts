/** Derive plain attribute text from trusted content. This does not sanitize HTML. */
export function contentText(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim()
}
