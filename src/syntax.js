import * as brand from '../.generated/brand.mjs';
import { tokens as t } from './palette.js';

export const tokenColors = [
  {
    name: 'General code',
    scope: [
      'source',
      'meta.embedded',
      'meta.template.expression',
      'meta.fstring',
      'source.astro variable.other.object.property',
      'source.astro variable.other.constant.property',
      'source.astro variable.other.constant.object.property',
    ],
    settings: { foreground: brand.dark.text.primary },
  },
  {
    name: 'Operators and separators',
    scope: [
      'keyword.operator',
      'punctuation.terminator',
      'punctuation.separator',
      'punctuation.support.type.property-name.begin.json',
      'punctuation.support.type.property-name.end.json',
      'punctuation.definition.tag.begin.html',
      'punctuation.definition.tag.end.html',
      'punctuation.definition.tag.begin.js.jsx',
      'punctuation.definition.tag.end.js.jsx',
      'punctuation.definition.tag.begin.tsx',
      'punctuation.definition.tag.end.tsx',
      'punctuation.definition.tag.begin.astro',
      'punctuation.definition.tag.end.astro',
      'source.astro meta.brace',
      'source.astro punctuation.definition.binding-pattern',
      'source.astro punctuation.definition.block',
      'source.astro punctuation.definition.parameters',
      'source.astro punctuation.definition.template-expression',
      'source.astro punctuation.definition.typeparameters',
      'source.astro punctuation.section.embedded',
      'source.astro storage.type.function.arrow',
      // Astro scopes frontmatter delimiters as comments.
      'source.astro comment',
    ],
    settings: { foreground: brand.dark.text.secondary },
  },
  {
    name: 'SQL punctuation',
    scope: ['punctuation.separator.comma.sql', 'punctuation.terminator.statement.sql'],
    settings: { foreground: brand.dark.text.muted },
  },
  {
    name: 'Parameters',
    scope: ['variable.parameter'],
    settings: { foreground: t.synParameter },
  },
  {
    name: 'CSS custom properties and CSS and Astro attributes',
    scope: [
      'variable.css',
      'variable.argument.css',
      'entity.other.attribute-name.css',
      'entity.other.attribute-name.astro',
    ],
    settings: { foreground: t.synParameter },
  },
  {
    name: 'HTML text',
    scope: ['text.html.basic'],
    settings: { foreground: brand.dark.text.primary },
  },
  {
    name: 'HTML attributes',
    scope: ['entity.other.attribute-name.html'],
    settings: { foreground: t.synParameter },
  },
  {
    name: 'SCSS Color Syntax',
    scope: ['variable.parameter.url.scss'],
    settings: { foreground: t.synKeyword },
  },
  {
    name: 'SCSS variables',
    scope: ['variable.scss', 'variable.other.scss'],
    settings: { foreground: t.synParameter },
  },
  {
    name: 'Variables',
    scope: [
      'variable.other.readwrite',
      'variable.other.local',
      'variable.sass',
      'variable.other.sass',
      'entity.other.attribute-name.js.jsx',
      'entity.other.attribute-name.tsx',
      'source.astro variable.other.object',
      'source.astro variable.other.constant',
      'source.astro variable.language',
    ],
    settings: { foreground: t.synVariable },
  },
  {
    name: 'SCSS color function keywords',
    scope: [
      'support.function.color.scss',
      'support.function.color.sass',
    ],
    settings: { foreground: t.synKeyword },
  },
  {
    name: 'Constants',
    scope: ['constant', 'constant.numeric', 'constant.language'],
    settings: { foreground: t.synConstant },
  },
  {
    name: 'Language keywords and types',
    scope: [
      'keyword',
      'storage.type',
      'storage.modifier',
      'entity.name.type',
      'support.type',
      'entity.name.tag.html',
      'entity.name.tag.js.jsx',
      'entity.name.tag.tsx',
      'entity.name.tag.astro',
      'support.class.component.astro',
      'source.astro support.class.component.tsx',
    ],
    settings: { foreground: t.synKeyword },
  },
  {
    name: 'Functions and calls',
    scope: [
      'entity.name.function',
      'variable.function',
      'support.function',
      'meta.function-call.generic.python',
    ],
    settings: { foreground: t.synGlow },
  },
  {
    name: 'Strings',
    scope: ['string'],
    settings: { foreground: t.synString },
  },
  {
    name: 'String punctuation and prefixes',
    scope: [
      'string punctuation',
      'storage.type.string',
    ],
    settings: { foreground: brand.dark.text.primary },
  },
  {
    name: 'String quotes',
    scope: ['punctuation.definition.string'],
    settings: { foreground: t.synString },
  },
  {
    name: 'YAML list dashes and key separators',
    scope: [
      'punctuation.definition.block.sequence.item.yaml',
      'punctuation.separator.map.value.yaml',
    ],
    settings: { foreground: brand.dark.text.muted },
  },
  {
    name: 'YAML strings',
    scope: ['source.yaml string', 'source.yaml punctuation.definition.string'],
    settings: { foreground: t.synParameter },
  },
  {
    name: 'YAML mapping keys',
    scope: [
      'entity.name.tag.yaml',
      'entity.name.tag.yaml punctuation.definition.string',
    ],
    settings: { foreground: t.synGlow },
  },
  {
    name: 'Comments',
    scope: [
      'comment',
      'comment punctuation',
      'comment.block.astro',
      'source.astro source comment',
    ],
    settings: { foreground: brand.dark.text.muted },
  },
];

export const semanticTokenColors = {
  '*': brand.dark.text.primary,
  comment: brand.dark.text.muted,
  string: t.synString,
  variable: t.synVariable,
  parameter: t.synParameter,
  property: brand.dark.text.primary,
  enumMember: t.synConstant,
  type: t.synKeyword,
  class: t.synKeyword,
  interface: t.synKeyword,
  typeParameter: t.synKeyword,
  function: t.synGlow,
  method: t.synGlow,
  number: t.synConstant,
};
