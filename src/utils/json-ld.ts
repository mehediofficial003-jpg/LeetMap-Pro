const JSON_LD_ESCAPES: Record<string, string> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

/**
 * Serializes a value for embedding in a JSON-LD `<script>` element.
 *
 * `JSON.stringify` does not escape `<`, `>`, or `&`, so a value containing
 * `</script>` could terminate the script element early. Replacing those
 * characters with their unicode escapes keeps the payload valid JSON
 * (`JSON.parse` returns the original value) while making it safe to embed.
 */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(
    /[<>&\u2028\u2029]/g,
    (char) => JSON_LD_ESCAPES[char],
  );
}
