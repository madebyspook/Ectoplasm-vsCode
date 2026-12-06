import { background, border, color, interaction, text } from '../.generated/brand.mjs';

export { background, border, color, interaction, text };

/** Colors that distinguish roles in syntax highlighting. */
export const tokens = {
  synVariable:  '#AD9CFA',
  synParameter: '#80B0FF',
  synKeyword:   color.cosmic,
  synConstant:  color.plasma,
  synString:    '#8ACAD7',
  synGlow:      color.neon,
};

/** Adjust a color's brightness by scaling each RGB channel. */
function scaleRgb(hex, factor) {
  return '#' + hex.slice(1).match(/../g)
    .map((channel) => Math.min(255, Math.round(parseInt(channel, 16) * factor)).toString(16).padStart(2, '0'))
    .join('').toUpperCase();
}

/** A brighter interaction color for matching text and symbol occurrences. */
export const occurrenceHighlight = `${scaleRgb(interaction.default, 1.5)}F2`;

/** Pair syntax foregrounds with their glow outline and halo colors. */
export function createGlowColors() {
  return {
    synGlow: {
      foreground: tokens.synGlow,
      outline: scaleRgb(color.electric, 0.09),
      halo: color.electric,
    },
    synKeyword: {
      foreground: tokens.synKeyword,
      outline: scaleRgb(tokens.synKeyword, 0.06),
      halo: scaleRgb(tokens.synKeyword, 0.8),
    },
    synConstant: {
      foreground: tokens.synConstant,
      outline: scaleRgb(tokens.synConstant, 0.22),
      halo: tokens.synConstant,
    },
    synVariable: {
      foreground: tokens.synVariable,
      outline: '#000000',
      halo: tokens.synVariable.toUpperCase(),
    },
    synParameter: {
      foreground: tokens.synParameter,
      outline: '#000000',
      halo: tokens.synParameter.toUpperCase(),
    },
  };
}
