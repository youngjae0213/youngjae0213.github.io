// CMS outlines may contain headings the author has not filled in.
export default function remarkEmptySections() {
  return (tree) => {
    const children = [];
    for (const node of [...tree.children].reverse()) {
      const next = children.at(-1);
      if (node.type === 'heading' && (!next ||
        (next.type === 'heading' && next.depth <= node.depth))) continue;
      children.push(node);
    }
    tree.children = children.reverse();
  };
}
