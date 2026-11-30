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
  'accept-charset': 'acceptCharset',
  'http-equiv': 'httpEquiv',
  'xlink:href': 'xlinkHref',
  'xml:lang': 'xmlLang',
  'xml:space': 'xmlSpace',
  'xmlns:xlink': 'xmlnsXlink',
};

const SVG_ATTRIBUTE_MAP: Record<string, string> = {
  'accent-height': 'accentHeight',
  'alignment-baseline': 'alignmentBaseline',
  'baseline-shift': 'baselineShift',
  'clip-path': 'clipPath',
  'clip-rule': 'clipRule',
  'color-interpolation': 'colorInterpolation',
  'color-interpolation-filters': 'colorInterpolationFilters',
  'dominant-baseline': 'dominantBaseline',
  'fill-opacity': 'fillOpacity',
  'fill-rule': 'fillRule',
  'flood-color': 'floodColor',
  'flood-opacity': 'floodOpacity',
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'font-style': 'fontStyle',
  'font-weight': 'fontWeight',
  'letter-spacing': 'letterSpacing',
  'marker-end': 'markerEnd',
  'marker-mid': 'markerMid',
  'marker-start': 'markerStart',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-opacity': 'strokeOpacity',
  'stroke-width': 'strokeWidth',
  'text-anchor': 'textAnchor',
  'text-decoration': 'textDecoration',
  'transform-origin': 'transformOrigin',
  'word-spacing': 'wordSpacing',
  'writing-mode': 'writingMode',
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

const escapeJsxText = (value: string): string =>
  value.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');

const escapeAttributeValue = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');

const convertStyle = (style: string): string => {
  const declarations = style
    .split(';')
    .map((declaration) => declaration.trim())
    .filter(Boolean);

  const properties = declarations.flatMap((declaration) => {
    const separatorIndex = declaration.indexOf(':');

    if (separatorIndex === -1) return [];

    const property = declaration.slice(0, separatorIndex).trim();
    const value = declaration.slice(separatorIndex + 1).trim();

    if (!property || !value) return [];

    const key = property.startsWith('--')
      ? `'${property}'`
      : toCamelCase(property);

    const escapedValue = value
      .replace(/\\/g, '\\\\')
      .replace(/'/g, "\\'")
      .replace(/\n/g, ' ');

    return [`${key}: '${escapedValue}'`];
  });

  return `{ ${properties.join(', ')} }`;
};

const convertAttribute = (attribute: Attr, quote: string): string => {
  const originalName = attribute.name.toLowerCase();

  if (originalName === 'style') {
    return `style=${convertStyle(attribute.value)}`;
  }

  const name =
    ATTRIBUTE_MAP[originalName] ??
    SVG_ATTRIBUTE_MAP[originalName] ??
    attribute.name;

  if (BOOLEAN_ATTRIBUTES.has(originalName)) {
    return `${name}={true}`;
  }

  if (originalName.startsWith('on')) {
    return `${name}={${quote}${escapeAttributeValue(attribute.value)}${quote}}`;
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

    if (!text.trim()) return '';

    return `${indentation}${escapeJsxText(text.trim())}`;
  }

  if (node.nodeType === Node.COMMENT_NODE) {
    const comment = node.textContent ?? '';

    return `${indentation}{/* ${comment.replace(/\*\//g, '* /')} */}`;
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

  const hasOnlyText = Array.from(element.childNodes).every(
    (child) => child.nodeType === Node.TEXT_NODE,
  );

  if (hasOnlyText && children.length === 1) {
    return `${indentation}${openingTag}>${escapeJsxText(
      element.textContent?.trim() ?? '',
    )}</${tagName}>`;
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
