import * as brand from '../.generated/brand.mjs';

/** Colors that distinguish roles in syntax highlighting. */
export const tokens = {
  synVariable:  brand.color['cosmic-light'],
  synParameter: brand.color['electric-light'],
  synKeyword:   brand.color.cosmic,
  synConstant:  brand.color.plasma,
  synString:    brand.color['ice-light'],
  synGlow:      brand.color.neon,
};

/** Adjust a color's brightness by scaling each RGB channel. */
function scaleRgb(hex, factor) {
  return '#' + hex.slice(1).match(/../g)
    .map((channel) => Math.min(255, Math.round(parseInt(channel, 16) * factor)).toString(16).padStart(2, '0'))
    .join('').toUpperCase();
}

/** Pair syntax foregrounds with their glow outline and halo colors. */
export function createGlowColors() {
  return {
    synGlow: {
      foreground: tokens.synGlow,
      outline: scaleRgb(brand.color.electric, 0.09),
      halo: brand.color.electric,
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
