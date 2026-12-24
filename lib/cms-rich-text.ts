import sanitizeHtml from "sanitize-html";

const cmsRichTextOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    "a",
    "blockquote",
    "br",
    "code",
    "col",
    "colgroup",
    "del",
    "em",
    "h2",
    "h3",
    "h4",
    "hr",
    "img",
    "li",
    "mark",
    "ol",
    "p",
    "pre",
    "s",
    "strong",
    "sub",
    "sup",
    "table",
    "tbody",
    "td",
    "th",
    "tr",
    "u",
    "ul",
  ],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    h2: ["style"],
    h3: ["style"],
    h4: ["style"],
    img: ["src", "alt", "title", "width", "height"],
    p: ["style"],
    col: ["style"],
    table: ["style"],
    td: ["colspan", "rowspan", "colwidth"],
    th: ["colspan", "rowspan", "colwidth"],
  },
  allowedStyles: {
    h2: { "text-align": [/^(left|center|right|justify)$/] },
    h3: { "text-align": [/^(left|center|right|justify)$/] },
    h4: { "text-align": [/^(left|center|right|justify)$/] },
    p: { "text-align": [/^(left|center|right|justify)$/] },
    col: { width: [/^\d+(?:px|%)$/] },
    table: {
      width: [/^\d+(?:px|%)$/],
      "min-width": [/^\d+(?:px|%)$/],
    },
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["https"] },
  allowProtocolRelative: false,
  transformTags: {
    a: (_tagName, attributes) => ({
      tagName: "a",
      attribs: { ...attributes, rel: "noopener noreferrer nofollow" },
    }),
  },
};

function sanitizeValue(value: unknown): unknown {
  if (typeof value === "string") {
    return value.includes("<")
      ? sanitizeHtml(value, cmsRichTextOptions)
      : value;
  }

  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }

  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, sanitizeValue(child)])
    );
  }

  return value;
}

export function sanitizeCmsRichText<T>(value: T): T {
  return sanitizeValue(value) as T;
}
