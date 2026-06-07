/**
 * Enterprise Design System - Main Export
 *
 * This is the central entry point for all design system modules.
 * Import design tokens, colors, typography, spacing, and animation tokens from here.
 *
 * Example usage:
 * ```typescript
 * import { colors, typography, spacing, tokens } from '@/design-system';
 *
 * // Using colors
 * const primaryColor = colors.semantic.primary.light[500];
 *
 * // Using typography
 * const headingStyle = typography.textStyles.heading.h1;
 *
 * // Using spacing
 * const padding = spacing.spacing[4]; // 16px
 *
 * // Using tokens
 * const elevation = tokens.shadows.md;
 * ```
 */

// Color system export
export * from './colors';
export type { ColorTheme, SemanticColorName, ColorShade } from './colors';

// Typography export
export * from './typography';
export type {
  FontSize,
  FontWeight,
  LineHeight,
  LetterSpacing,
  TextStyle,
} from './typography';

// Spacing system export
export * from './spacing';
export type { SpacingValue, ComponentSize } from './spacing';

// Design tokens export
export * from './tokens';
export type {
  ShadowSize,
  BorderRadiusSize,
  AnimationDurationSize,
  ZIndexLayer,
  BreakpointSize,
} from './tokens';

/**
 * Design System Configuration
 * Global settings and metadata
 */
export const designSystemConfig = {
  version: '1.0.0',
  name: 'ARP Dev Solutions Design System',
  description: 'Enterprise-grade design system with WCAG 2.2 AA compliance',
  wcagCompliance: 'WCAG 2.2 Level AA',
  lastUpdated: '2024',
  author: 'ARP Dev Solutions Design Team',
};

/**
 * Design System Features
 */
export const designSystemFeatures = {
  hasLightTheme: true,
  hasDarkTheme: true,
  hasAccessibilityFeatures: true,
  hasSemanticColors: true,
  hasResponsiveSpacing: true,
  hasAnimationTokens: true,
  hasTypographyScale: true,
};

/**
 * Complete design system object for programmatic access
 */
import { colors } from './colors';
import * as typographyModule from './typography';
import * as spacingModule from './spacing';
import * as tokensModule from './tokens';

export const designSystem = {
  colors,
  typography: {
    fontFamily: typographyModule.fontFamily,
    fontSize: typographyModule.fontSize,
    fontWeight: typographyModule.fontWeight,
    lineHeight: typographyModule.lineHeight,
    letterSpacing: typographyModule.letterSpacing,
    textStyles: typographyModule.textStyles,
  },
  spacing: {
    spacing: spacingModule.spacing,
    spacingCombinations: spacingModule.spacingCombinations,
    componentSpacing: spacingModule.componentSpacing,
    layoutSpacing: spacingModule.layoutSpacing,
  },
  tokens: {
    shadows: tokensModule.shadows,
    borderRadius: tokensModule.borderRadius,
    animationDuration: tokensModule.animationDuration,
    animationTiming: tokensModule.animationTiming,
    transitions: tokensModule.transitions,
    zIndex: tokensModule.zIndex,
    opacity: tokensModule.opacity,
    breakpoints: tokensModule.breakpoints,
  },
} as const;

/**
 * Type for the complete design system
 */
export type DesignSystem = typeof designSystem;
