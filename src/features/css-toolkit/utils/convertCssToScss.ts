import postcss, {
  type AtRule,
  type ChildNode,
  type Comment,
  type Declaration,
  type Rule,
} from 'postcss';

const indent = (level: number) => '  '.repeat(level);

const nestSelector = (parent: string, child: string): string => {
  return child
    .split(',')
    .map((selector) => {
      const trimmed = selector.trim();

      return trimmed.includes('&')
        ? trimmed.replace(/&/g, parent)
        : `${parent} ${trimmed}`;
    })
    .join(', ');
};

const convertNode = (
  node: ChildNode,
  level: number,
  parentSelector?: string,
): string => {
  const spacing = indent(level);

  if (node.type === 'decl') {
    const declaration = node as Declaration;

    return `${spacing}${declaration.prop}: ${declaration.value}${declaration.important ? ' !important' : ''};`;
  }

  if (node.type === 'comment') {
    const comment = node as Comment;

    return `${spacing}/*${comment.text}*/`;
  }

  if (node.type === 'rule') {
    const rule = node as Rule;
    const selector = parentSelector
      ? nestSelector(parentSelector, rule.selector)
      : rule.selector;

    const children = rule.nodes
      ?.map((child) => convertNode(child, level + 1, selector))
      .filter(Boolean)
      .join('\n');

    return `${spacing}${selector} {\n${children}\n${spacing}}`;
  }

  if (node.type === 'atrule') {
    const atRule = node as AtRule;
    const params = atRule.params ? ` ${atRule.params}` : '';
    const header = `${spacing}@${atRule.name}${params}`;

    if (!atRule.nodes) {
      return `${header};`;
    }

    const children = atRule.nodes
      .map((child) => convertNode(child, level + 1))
      .filter(Boolean)
      .join('\n');

    return `${header} {\n${children}\n${spacing}}`;
  }

  return '';
};

export const convertCssToScss = (css: string): string => {
  const root = postcss.parse(css);

  return (
    root.nodes
      ?.map((node) => convertNode(node, 0))
      .filter(Boolean)
      .join('\n\n') ?? ''
  );
};
