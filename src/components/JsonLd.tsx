interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders structured JSON-LD metadata for Search Engines and Generative AI engines.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
