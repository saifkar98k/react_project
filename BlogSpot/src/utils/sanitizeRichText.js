const allowedTags = new Set([
  "A",
  "B",
  "BLOCKQUOTE",
  "BR",
  "CODE",
  "EM",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "HR",
  "I",
  "LI",
  "OL",
  "P",
  "PRE",
  "S",
  "STRONG",
  "SUB",
  "SUP",
  "TABLE",
  "TBODY",
  "TD",
  "TH",
  "THEAD",
  "TR",
  "U",
  "UL",
]);

const tagsToRemove = new Set([
  "AUDIO",
  "BUTTON",
  "EMBED",
  "FORM",
  "IFRAME",
  "IMG",
  "INPUT",
  "MATH",
  "OBJECT",
  "SCRIPT",
  "SELECT",
  "STYLE",
  "SVG",
  "TEMPLATE",
  "TEXTAREA",
  "VIDEO",
]);

function isSafeHref(value) {
  const href = value.trim();

  if (!href) return false;
  if (!/^[a-z][a-z\d+.-]*:/i.test(href)) return true;

  try {
    return ["http:", "https:", "mailto:"].includes(new URL(href).protocol);
  } catch {
    return false;
  }
}

function sanitizeNode(node, document) {
  if (node.nodeType === 3) {
    return document.createTextNode(node.textContent || "");
  }

  if (node.nodeType !== 1 || tagsToRemove.has(node.tagName)) {
    return document.createDocumentFragment();
  }

  const children = [...node.childNodes].map((child) =>
    sanitizeNode(child, document),
  );

  if (!allowedTags.has(node.tagName)) {
    const fragment = document.createDocumentFragment();
    children.forEach((child) => fragment.append(child));
    return fragment;
  }

  const cleanNode = document.createElement(node.tagName.toLowerCase());
  if (node.tagName === "A") {
    const href = node.getAttribute("href");
    if (href && isSafeHref(href)) cleanNode.setAttribute("href", href);
    const title = node.getAttribute("title");
    if (title) cleanNode.setAttribute("title", title);
  }

  children.forEach((child) => cleanNode.append(child));
  return cleanNode;
}

export function sanitizeRichText(html) {
  const document = new DOMParser().parseFromString(html || "", "text/html");
  const fragment = document.createDocumentFragment();
  [...document.body.childNodes].forEach((node) =>
    fragment.append(sanitizeNode(node, document)),
  );

  const container = document.createElement("div");
  container.append(fragment);
  return container.innerHTML;
}
