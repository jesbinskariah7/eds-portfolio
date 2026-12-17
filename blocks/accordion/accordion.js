/**
 * Accordion block
 * Authoring: one row per item. Column 1 = title, column 2 = content.
 * Uses native <details>/<summary>. A shared `name` keeps one item open at a time.
 */
let accordionCount = 0;

export default function decorate(block) {
  accordionCount += 1;
  const groupName = `accordion-${accordionCount}`;

  [...block.children].forEach((row) => {
    const [titleCell, bodyCell] = row.children;
    if (!titleCell) return;

    const summary = document.createElement('summary');
    summary.className = 'accordion-item-title';
    summary.append(...titleCell.childNodes);

    const body = document.createElement('div');
    body.className = 'accordion-item-body';
    if (bodyCell) body.append(...bodyCell.childNodes);

    const details = document.createElement('details');
    details.className = 'accordion-item';
    details.setAttribute('name', groupName);
    details.append(summary, body);

    row.replaceWith(details);
  });
}
