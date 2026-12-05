import postcss, { type Rule } from 'postcss';

const getNestedSelector = (parent: string, child: string): string => {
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

export const convertCssToScss = (css: string): string => {
  const root = postcss.parse(css);

  const convertRule = (rule: Rule, indent = 0): string => {
    const spacing = '  '.repeat(indent);

    const declarations: string[] = [];
    const nestedRules: string[] = [];

    rule.nodes?.forEach((node) => {
      if (node.type === 'decl') {
        declarations.push(
          `${spacing}  ${node.prop}: ${node.value}${node.important ? ' !important' : ''};`,
        );
      }

      if (node.type === 'rule') {
        const selector = getNestedSelector(rule.selector, node.selector);

        nestedRules.push(
          convertRule(
            {
              ...node,
              selector,
            } as Rule,
            indent + 1,
          ),
        );
      }
    });

    const lines = [
      `${spacing}${rule.selector} {`,
      ...declarations,
      ...nestedRules,
      `${spacing}}`,
    ];

    return lines.join('\n');
  };

  return (
    root.nodes
      ?.filter((node): node is Rule => node.type === 'rule')
      .map((rule) => convertRule(rule))
      .join('\n\n') ?? ''
  );
};
