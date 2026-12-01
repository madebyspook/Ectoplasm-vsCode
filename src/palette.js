// Shared colors for the workbench, syntax highlighting, and optional glow.
export const palette = {
  electric: '#3C86FF',
  electricLight: '#80B0FF',
  cosmic: '#4545D9',
  lavender: '#AD9CFA',
  ice: '#00D9F5',
  iceSoft: '#8ACAD7',
  plasma: '#F044C8',
  neon: '#D6E5FF',
  bgPrimary: '#0F0F14',
  bgSecondary: '#131620',
  bgTertiary: '#1C2230',
  bgInteract: '#1B2336',
  bgInteractInactive: '#1B233626',
  border: '#25355B',
  buttonBorder: '#25355B',
  textPrimary: '#CCDCF5',
  textSecondary: '#6A7C99',
  textMuted: '#4F6180',
};

export const tokens = {
  // Syntax
  synVariable:  palette.lavender,
  synParameter: palette.electricLight,
  synKeyword:   palette.cosmic,
  synConstant:  palette.plasma,
  synString:    palette.iceSoft,
  synGlow:      palette.neon,

  // Source control decorations
  scmModified:  palette.electric,
  scmUntracked: palette.cosmic,
  scmRemoved:   palette.plasma,
};

// Scale RGB channels toward black for glow outlines and muted halos.
function darken(hex, strength) {
  return '#' + hex.slice(1).match(/../g)
    .map((channel) => Math.round(parseInt(channel, 16) * strength).toString(16).padStart(2, '0'))
    .join('').toUpperCase();
}

export function createGlowColors() {
  return {
    synGlow: {
      foreground: tokens.synGlow,
      outline: darken(palette.electric, 0.09),
      halo: palette.electric,
    },
    synKeyword: {
      foreground: tokens.synKeyword,
      outline: darken(tokens.synKeyword, 0.06),
      halo: darken(tokens.synKeyword, 0.8),
    },
    synConstant: {
      foreground: tokens.synConstant,
      outline: darken(tokens.synConstant, 0.22),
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
