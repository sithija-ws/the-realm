// ==============================================================================
// THE REALM — Basalt Workbench Design System Tokens (Zero 3D Dependencies)
// Shared constants for both THE SIGNAL (2D Editorial) and THE REALM (3D Engine).
// ==============================================================================

export const BASALT_COLORS = {
  deepGround: '#08090C',
  matteBasalt: '#101218',
  machinedSlate: '#161A22',
  structuralRule: '#242936',
  ashChalk: '#EFE9E0',
  warmGraphite: '#9BA1AE',
  forgeAmber: '#FF5C00',
  solarBrass: '#E5A93C',
  blueprintOxide: '#60A5FA',
  verdigris: '#34D399',
} as const;

export const BASALT_TYPOGRAPHY = {
  display: {
    fontFamily: 'var(--font-display)',
    heroClamp: 'clamp(2.25rem, 5vw, 4.25rem)',
    headingClamp: 'clamp(1.75rem, 3.2vw, 2.75rem)',
    trackingTight: '-0.03em',
  },
  body: {
    fontFamily: 'var(--font-sans)',
    sizeBase: '1rem',
    sizeLead: '1.0625rem',
    lineHeight: 1.65,
    maxMeasure: '64ch',
  },
  mono: {
    fontFamily: 'var(--font-mono)',
    labelSize: '0.75rem',
    trackingWide: '0.1em',
  },
} as const;

export const BASALT_SPACING = {
  containerMax: '76rem',
  sectionGapDesktop: '6rem',
  sectionGapMobile: '4rem',
  platePaddingDesktop: '2rem',
  platePaddingMobile: '1.25rem',
} as const;

export const BASALT_RADII = {
  sharp: '2px',
  plate: '4px',
} as const;

export const BASALT_MOTION = {
  easeArchitectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
  fastMs: 180,
  normalMs: 280,
} as const;

export type BasaltSignalRole =
  | 'execution'
  | 'academic'
  | 'schema'
  | 'verified'
  | 'neutral';

export function getBasaltAccentColor(role: BasaltSignalRole): string {
  switch (role) {
    case 'execution':
      return BASALT_COLORS.forgeAmber;
    case 'academic':
      return BASALT_COLORS.solarBrass;
    case 'schema':
      return BASALT_COLORS.blueprintOxide;
    case 'verified':
      return BASALT_COLORS.verdigris;
    case 'neutral':
    default:
      return BASALT_COLORS.warmGraphite;
  }
}
