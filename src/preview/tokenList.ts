/**
 * Catalog of the design tokens defined in the @theme block of src/index.css.
 * Values are intentionally not repeated here: the preview reads them at runtime
 * with getComputedStyle, so src/index.css stays the single source.
 * See specs/001-design-tokens-components/data-model.md.
 */

export type TokenStatus = 'figma' | 'provisional'

export interface TokenEntry {
  /** CSS custom property, e.g. --color-text-primary */
  name: string
  /** Tailwind utility the token produces, e.g. bg-text-primary */
  utility: string
  /** Figma variable name, or "frame value" when Figma has no variable */
  figmaSource: string
  status: TokenStatus
}

const figma = (name: string, utility: string, figmaSource: string): TokenEntry => ({
  name,
  utility,
  figmaSource,
  status: 'figma',
})

export const paletteColors: TokenEntry[] = [
  figma('--color-white', 'bg-white', 'White'),
  figma('--color-neutral-black', 'bg-neutral-black', 'color/neutral/black'),
  figma('--color-neutral-600', 'bg-neutral-600', 'color/neutral/600'),
  figma('--color-lavender-400', 'bg-lavender-400', 'color/lavender/400'),
  figma('--color-seablue-300', 'bg-seablue-300', 'color/seablue/300'),
  figma('--color-darkblue-100', 'bg-darkblue-100', 'color/dark blue/100'),
  figma('--color-darkblue-700', 'bg-darkblue-700', 'color/dark blue/700'),
  figma('--color-green', 'bg-green', 'Green'),
]

export const semanticColors: TokenEntry[] = [
  figma('--color-text-primary', 'bg-text-primary', 'colors/text/textPrimary'),
  figma('--color-text-secondary', 'bg-text-secondary', 'colors/text/textSecondary'),
  figma('--color-text-action', 'bg-text-action', 'colors/text/textActionPrimary'),
  figma('--color-icon-action', 'bg-icon-action', 'colors/icon/iconAction'),
  figma('--color-icon-secondary', 'bg-icon-secondary', 'colors/icon/iconSecondary'),
  figma('--color-icon-inverted', 'bg-icon-inverted', 'colors/icon/iconPrimaryInverted'),
  figma('--color-surface-primary', 'bg-surface-primary', 'colors/surface/surfacePrimary'),
  figma('--color-border-secondary', 'bg-border-secondary', 'colors/border/borderSecondaryDefault'),
  figma('--color-button-text-social', 'bg-button-text-social', 'button-general-text'),
  figma('--color-overlay-action', 'bg-overlay-action', 'frame value (icon button, segmented track)'),
  figma('--color-track-inactive', 'bg-track-inactive', 'frame value (StepProgress inactive)'),
  figma('--color-border-outline', 'bg-border-outline', 'frame value (outline button border)'),
  {
    name: '--color-error',
    utility: 'bg-error',
    figmaSource: 'none: no error state in the frame',
    status: 'provisional',
  },
]

export interface FontEntry extends TokenEntry {
  sampleClass: string
}

export const fonts: FontEntry[] = [
  { ...figma('--font-sans', 'font-sans', 'body/* (Arial)'), sampleClass: 'font-sans' },
  {
    name: '--font-heading',
    utility: 'font-heading',
    figmaSource: 'Loew Next Arabic ExtraBold (free fallback, swap point)',
    status: 'provisional',
    sampleClass: 'font-heading font-bold',
  },
  {
    ...figma('--font-label', 'font-label', 'Inter Semi Bold (social buttons)'),
    sampleClass: 'font-label font-semibold',
  },
]

export interface TextStyleEntry extends TokenEntry {
  /** Classes that reproduce the full Figma text style */
  sampleClass: string
  sample: string
}

export const textStyles: TextStyleEntry[] = [
  {
    ...figma('--text-body-s', 'text-body-s', 'body/S/regular'),
    sampleClass: 'font-sans text-body-s',
    sample: 'Prefix',
  },
  {
    ...figma('--text-body-m', 'text-body-m', 'body/M/regular'),
    sampleClass: 'font-sans text-body-m',
    sample: 'or continue with',
  },
  {
    ...figma('--text-body-l', 'text-body-l', 'body/L/regular'),
    sampleClass: 'font-sans text-body-l',
    sample: 'Create your account to access all features.',
  },
  {
    ...figma('--text-heading-l', 'text-heading-l', 'frame value ("Join our community")'),
    sampleClass: 'font-heading text-heading-l text-text-action',
    sample: 'Join our community',
  },
  {
    ...figma('--text-title-m', 'text-title-m', 'frame value (top bar title, primary button)'),
    sampleClass: 'font-heading text-title-m uppercase text-text-action',
    sample: 'Create an account',
  },
  {
    ...figma('--text-label-m', 'text-label-m', 'frame value (segmented control labels)'),
    sampleClass: 'font-heading text-label-m text-text-action',
    sample: 'Email',
  },
  {
    ...figma('--text-label-s', 'text-label-s', 'frame value (text-link label)'),
    sampleClass: 'font-heading text-label-s uppercase underline text-text-action',
    sample: 'Log in',
  },
  {
    ...figma('--text-label-social', 'text-label-social', 'frame value (Apple / Google labels)'),
    sampleClass: 'font-label text-label-social text-button-text-social',
    sample: 'Google',
  },
]

export interface SpacingEntry {
  figmaSource: string
  step: string
  /** Width utility for the sample bar */
  sampleClass: string
}

export const spacingScale: SpacingEntry[] = [
  { figmaSource: 'spacing/spacingNone', step: '0', sampleClass: 'w-0' },
  { figmaSource: 'spacing/spacingXs, spacing/half', step: '1', sampleClass: 'w-1' },
  { figmaSource: 'spacing/spacingS', step: '2', sampleClass: 'w-2' },
  { figmaSource: 'spacing/spacingM', step: '3', sampleClass: 'w-3' },
  { figmaSource: 'spacing/spacingL, spacing/3', step: '4', sampleClass: 'w-4' },
  { figmaSource: 'spacing/spacing2Xl', step: '6', sampleClass: 'w-6' },
]

export interface RadiusEntry extends TokenEntry {
  sampleClass: string
}

export const radii: RadiusEntry[] = [
  { ...figma('--radius-xs', 'rounded-xs', 'radius/xSmall'), sampleClass: 'rounded-xs' },
  { ...figma('--radius-sm', 'rounded-sm', 'radius/radiusS, radius/small'), sampleClass: 'rounded-sm' },
  { ...figma('--radius-md', 'rounded-md', 'radius/radiusM'), sampleClass: 'rounded-md' },
  { ...figma('--radius-full', 'rounded-full', 'radius/radiusFull'), sampleClass: 'rounded-full' },
]

export interface EffectEntry extends TokenEntry {
  sampleClass: string
}

export const effects: EffectEntry[] = [
  {
    ...figma('--shadow-segment', 'shadow-segment', 'frame value (selected segment shadow)'),
    sampleClass: 'shadow-segment bg-surface-primary',
  },
  {
    ...figma('--blur-glass', 'backdrop-blur-glass', 'frame value (icon button, segmented track)'),
    sampleClass: 'backdrop-blur-glass bg-overlay-action',
  },
]
