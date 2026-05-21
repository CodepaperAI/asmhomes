import sanitizeHtml from "sanitize-html";

const allowedTags = [
  ...sanitizeHtml.defaults.allowedTags,
  "img",
  "figure",
  "figcaption",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
];

export function sanitizeBlogContent(html?: string | null) {
  return sanitizeHtml(html ?? "", {
    allowedTags,
    allowedAttributes: {
      a: ["href", "name", "target", "rel"],
      img: ["src", "alt", "width", "height", "loading", "decoding"],
      "*": ["role", "itemscope", "itemtype", "itemprop"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: (_tagName, attribs) => {
        const href = attribs.href ?? "";
        const isExternal = href.startsWith("http") && !href.includes("asmhomeinspection.ca");

        return {
          tagName: "a",
          attribs: {
            ...attribs,
            rel: "noopener noreferrer",
            ...(isExternal ? { target: "_blank" } : {}),
          },
        };
      },
      img: (_tagName, attribs) => ({
        tagName: "img",
        attribs: {
          ...attribs,
          loading: "eager",
          decoding: attribs.decoding || "async",
        },
      }),
    },
  });
}
