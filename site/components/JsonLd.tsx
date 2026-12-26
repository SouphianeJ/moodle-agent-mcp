/**
 * Structured data for the search engines (schema.org). A data block, not a script: the browser does not run it and the CSP
 * needs no hash for it (scripts/csp-hashes.mjs skips it). "<" is escaped so that a text can never close the element.
 */
export function JsonLd({ data }: { data: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
