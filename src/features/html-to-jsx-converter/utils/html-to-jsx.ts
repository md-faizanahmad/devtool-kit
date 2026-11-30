import type { HtmlToJsxOptions, HtmlToJsxResult } from '../html-to-jsx.types';

const ATTRIBUTE_MAP: Record<string, string> = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  minlength: 'minLength',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
  autofocus: 'autoFocus',
  autocomplete: 'autoComplete',
  crossorigin: 'crossOrigin',
  contenteditable: 'contentEditable',
  spellcheck: 'spellCheck',
  srcset: 'srcSet',
  usemap: 'useMap',
  datetime: 'dateTime',
  cellpadding: 'cellPadding',
  cellspacing: 'cellSpacing',
  frameborder: 'frameBorder',
  enctype: 'encType',
  formaction: 'formAction',
  formenctype: 'formEncType',
  formmethod: 'formMethod',
  formnovalidate: 'formNoValidate',
  formtarget: 'formTarget',
  novalidate: 'noValidate',
};

const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

const BOOLEAN_ATTRIBUTES = new Set([
  'allowfullscreen',
  'async',
  'autofocus',
  'autoplay',
  'checked',
  'controls',
  'default',
  'defer',
  'disabled',
  'formnovalidate',
  'hidden',
  'ismap',
  'loop',
  'multiple',
  'muted',
  'nomodule',
  'novalidate',
  'open',
  'playsinline',
  'readonly',
  'required',
  'reversed',
  'selected',
]);

const toCamelCase = (value: string): string =>
  value.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

const convertStyle = (style: string): string => {
  const declarations = style
    .split(';')
    .map((declaration) => declaration.trim())
    .filter(Boolean);

  const properties = declarations.map((declaration) => {
    const separatorIndex = declaration.indexOf(':');

    if (separatorIndex === -1) return null;

    const property = declaration.slice(0, separatorIndex).trim();
    const value = declaration.slice(separatorIndex + 1).trim();

    if (!property || !value) return null;

    const key = property.startsWith('--')
      ? `'${property}'`
      : toCamelCase(property);

    return `${key}: '${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  });

  return `{ ${properties.filter(Boolean).join(', ')} }`;
};

const escapeAttributeValue = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const convertAttribute = (attribute: Attr, quote: string): string => {
  const originalName = attribute.name.toLowerCase();
  const name = ATTRIBUTE_MAP[originalName] ?? attribute.name;

  if (originalName === 'style') {
    return `style=${convertStyle(attribute.value)}`;
  }

  if (BOOLEAN_ATTRIBUTES.has(originalName)) {
    return attribute.value === ''
      ? name
      : `${name}={${attribute.value === 'true'}}`;
  }

  return `${name}=${quote}${escapeAttributeValue(attribute.value)}${quote}`;
};

const convertNode = (
  node: Node,
  depth: number,
  options: HtmlToJsxOptions,
): string => {
  const indentation = ' '.repeat(depth * options.indentSize);

  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent ?? '';

    return text.trim() ? `${indentation}${text.trim()}` : '';
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return '';
  }

  const element = node as Element;
  const tagName = element.tagName.toLowerCase();
  const quote = options.quoteStyle === 'single' ? "'" : '"';

  const attributes = Array.from(element.attributes)
    .map((attribute) => convertAttribute(attribute, quote))
    .join(' ');

  const openingTag = attributes ? `<${tagName} ${attributes}` : `<${tagName}`;

  if (VOID_ELEMENTS.has(tagName)) {
    return `${indentation}${openingTag} />`;
  }

  const children = Array.from(element.childNodes)
    .map((child) => convertNode(child, depth + 1, options))
    .filter(Boolean);

  if (children.length === 0) {
    return `${indentation}${openingTag}></${tagName}>`;
  }

  return [
    `${indentation}${openingTag}>`,
    ...children,
    `${indentation}</${tagName}>`,
  ].join('\n');
};

export const convertHtmlToJsx = (
  input: string,
  options: HtmlToJsxOptions,
): HtmlToJsxResult => {
  if (!input.trim()) {
    return {
      jsx: '',
      error: 'Please enter HTML markup.',
    };
  }

  try {
    const parser = new DOMParser();
    const document = parser.parseFromString(input, 'text/html');

    const nodes = Array.from(document.body.childNodes)
      .map((node) => convertNode(node, 0, options))
      .filter(Boolean);

    const jsx = nodes.join('\n');

    if (!jsx) {
      return {
        jsx: '',
        error: 'No valid HTML elements or text were found.',
      };
    }

    return {
      jsx: options.useFragment ? `<> \n${jsx}\n</>` : jsx,
      error: null,
    };
  } catch {
    return {
      jsx: '',
      error: 'Unable to convert the provided HTML.',
    };
  }
};
