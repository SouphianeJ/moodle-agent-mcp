/**
 * French typography of the texts, applied once when a page reads them: a curly apostrophe between two letters, a no-break
 * space before : ; ? ! % » and after «. The `code` spans and the addresses are left as they are.
 */
function french(text: string): string {
  return text
    .split(/(`[^`]+`)/g)
    .map((part) =>
      part.startsWith('`') && part.length > 1
        ? part
        : part
            .replace(/(\p{L})'(?=[\p{L}\d«*])/gu, '$1’')
            .replace(/(\p{L})'$/u, '$1’')
            .replace(/ (?=[:;?!%»])/g, ' ')
            .replace(/« /g, '« '),
    )
    .join('');
}

export function typography<T>(value: T): T {
  if (typeof value === 'string') return french(value) as T;
  if (Array.isArray(value)) return value.map((v) => typography(v)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typography(v)])) as T;
  }
  return value;
}
