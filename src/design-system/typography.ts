/**
 * Enterprise Design System - Typography
 *
 * This module defines the complete typography system including:
 * - Font families (headings, body, code)
 * - Font sizes from 12px to 72px (8 scale stops)
 * - Font weights (400, 500, 600, 700, 800)
 * - Line heights for optimal readability
 * - Letter spacing for visual hierarchy
 * - Pre-configured text styles for common use cases
 *
 * Design Principles:
 * - Heading font (Space Grotesk): Modern, geometric, strong visual presence
 * - Body font (Roboto): Highly readable, clean, professional
 * - Monospace font (Courier New): Code blocks, technical content
 */

/**
 * Font family definitions
 */
export const fontFamily = {
  // Modern geometric sans-serif for headings - premium, distinctive
  heading: "'Space Grotesk', 'Trebuchet MS', sans-serif",
  // Highly readable sans-serif for body text - proven accessibility
  body: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  // Monospace for code and technical content
  mono: "'Courier New', 'Courier', monospace",
  // Fallback sans-serif stack
  sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
};

/**
 * Font size scale (12px base, exponential growth)
 * Follows modern design system standards: xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl, 7xl
 */
export const fontSize = {
  xs: '12px',      // Small labels, captions
  sm: '14px',      // Secondary text, helper text
  base: '16px',    // Standard body text
  lg: '18px',      // Large body text, prominent labels
  xl: '20px',      // Small headings, emphasis
  '2xl': '24px',   // Section headings
  '3xl': '30px',   // Page headings
  '4xl': '36px',   // Hero headings
  '5xl': '48px',   // Large hero text
  '6xl': '60px',   // Extra large headings
  '7xl': '72px',   // Maximum headline size
};

/**
 * Font weight scale
 * Provides visual hierarchy and emphasis
 */
export const fontWeight = {
  light: 300,      // Rarely used, reduced prominence
  normal: 400,     // Standard body text
  medium: 500,     // Slightly emphasized text, labels
  semibold: 600,   // Strong emphasis, subheadings
  bold: 700,       // Headings, strong emphasis
  extrabold: 800,  // Maximum emphasis
};

/**
 * Line height scale (unitless values)
 * Optimal for readability: 1.2-1.8 depending on context
 */
export const lineHeight = {
  tight: 1.2,      // Headings, compact text
  snug: 1.375,     // Subheadings, medium density
  normal: 1.5,     // Standard body text (most readable)
  relaxed: 1.625,  // Large text, emphasis
  loose: 1.75,     // Very readable, accessibility-focused
  extra: 1.8,      // Maximum readability, accessibility
};

/**
 * Letter spacing scale (em units)
 * Used for visual hierarchy and spacing refinement
 */
export const letterSpacing = {
  tighter: '-0.05em',   // Tightly tracked headings
  tight: '-0.025em',    // Headings
  normal: '0em',        // Standard tracking
  wide: '0.025em',      // Medium tracking
  wider: '0.05em',      // Increased tracking
  widest: '0.1em',      // Maximum tracking (rare, emphasis)
};

/**
 * Pre-configured text styles
 * Use these for consistent text rendering across the app
 */
export const textStyles = {
  // Heading styles
  heading: {
    h1: {
      fontSize: '48px',     // 4xl
      fontWeight: 800,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      fontFamily: fontFamily.heading,
    } as const,

    h2: {
      fontSize: '36px',     // 3xl
      fontWeight: 700,
      lineHeight: 1.3,
      letterSpacing: '-0.015em',
      fontFamily: fontFamily.heading,
    } as const,

    h3: {
      fontSize: '30px',     // 2xl
      fontWeight: 700,
      lineHeight: 1.4,
      letterSpacing: '-0.01em',
      fontFamily: fontFamily.heading,
    } as const,

    h4: {
      fontSize: '24px',     // xl
      fontWeight: 600,
      lineHeight: 1.4,
      fontFamily: fontFamily.heading,
    } as const,

    h5: {
      fontSize: '20px',
      fontWeight: 600,
      lineHeight: 1.5,
      fontFamily: fontFamily.heading,
    } as const,

    h6: {
      fontSize: '18px',
      fontWeight: 600,
      lineHeight: 1.5,
      fontFamily: fontFamily.heading,
    } as const,
  },

  // Body text styles
  body: {
    lg: {
      fontSize: '18px',
      fontWeight: 400,
      lineHeight: 1.6,
      fontFamily: fontFamily.body,
    } as const,

    base: {
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: 1.6,
      fontFamily: fontFamily.body,
    } as const,

    sm: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: 1.5,
      fontFamily: fontFamily.body,
    } as const,

    xs: {
      fontSize: '12px',
      fontWeight: 400,
      lineHeight: 1.5,
      fontFamily: fontFamily.body,
    } as const,
  },

  // Label and UI text styles
  label: {
    lg: {
      fontSize: '16px',
      fontWeight: 600,
      lineHeight: 1.5,
      fontFamily: fontFamily.body,
      letterSpacing: '0.025em',
    } as const,

    base: {
      fontSize: '14px',
      fontWeight: 600,
      lineHeight: 1.5,
      fontFamily: fontFamily.body,
      letterSpacing: '0.025em',
    } as const,

    sm: {
      fontSize: '12px',
      fontWeight: 600,
      lineHeight: 1.5,
      fontFamily: fontFamily.body,
      letterSpacing: '0.05em',
    } as const,
  },

  // Code styles
  code: {
    inline: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: 1.5,
      fontFamily: fontFamily.mono,
      letterSpacing: '0em',
    } as const,

    block: {
      fontSize: '13px',
      fontWeight: 400,
      lineHeight: 1.6,
      fontFamily: fontFamily.mono,
      letterSpacing: '0em',
    } as const,
  },

  // Utility/helper styles
  caption: {
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: 1.5,
    fontFamily: fontFamily.body,
    letterSpacing: '0.025em',
  } as const,

  button: {
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: 1.5,
    fontFamily: fontFamily.body,
    letterSpacing: '0.025em',
    textTransform: 'none',
  } as const,

  // Accent text for emphasis
  accent: {
    fontSize: '14px',
    fontWeight: 700,
    lineHeight: 1.5,
    fontFamily: fontFamily.heading,
    letterSpacing: '0.025em',
  } as const,
};

/**
 * CSS Custom Properties for typography
 * Can be used as CSS variables in your stylesheets
 */
export const typographyCSSVariables = {
  '--font-heading': fontFamily.heading,
  '--font-body': fontFamily.body,
  '--font-mono': fontFamily.mono,
  '--text-xs': `${fontSize.xs} / ${lineHeight.normal}`,
  '--text-sm': `${fontSize.sm} / ${lineHeight.normal}`,
  '--text-base': `${fontSize.base} / ${lineHeight.normal}`,
  '--text-lg': `${fontSize.lg} / ${lineHeight.relaxed}`,
} as const;

/**
 * Type definitions for typography usage
 */
export type FontSize = keyof typeof fontSize;
export type FontWeight = keyof typeof fontWeight;
export type LineHeight = keyof typeof lineHeight;
export type LetterSpacing = keyof typeof letterSpacing;
export type TextStyle = keyof typeof textStyles;
