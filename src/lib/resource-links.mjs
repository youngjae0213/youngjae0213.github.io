export const resourceLink = {
  target: '_blank',
  rel: 'noopener noreferrer',
  title: 'Opens in a new tab',
};

// Apply the same behavior to references written inline in Markdown.
export function rehypeResourceLinks() {
  function visit(node) {
    if (node.tagName === 'a' && !('download' in node.properties)) {
      const href = node.properties.href ?? '';
      if (/^(?:https?:\/\/|\/uploads\/)|\.pdf(?:[?#]|$)/i.test(href)) {
        node.properties = { ...resourceLink, ...node.properties };
      }
    }
    node.children?.forEach(visit);
  }
  return visit;
}
