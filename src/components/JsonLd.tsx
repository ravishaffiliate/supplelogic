/**
 * Renders one or more JSON-LD graphs as <script type="application/ld+json">.
 * Server component — keep it free of client-only APIs so it can be dropped into
 * any layout or page. Mirrors the inline pattern already used on the blog post
 * page, just deduplicated.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  const graphs = Array.isArray(data) ? data : [data];
  return (
    <>
      {graphs.map((graph, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
      ))}
    </>
  );
}

export default JsonLd;
