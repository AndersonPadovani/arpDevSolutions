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
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
    '5xl': '48px',
    '6xl': '60px',
    '7xl': '72px', // Maximum headline size
};
/**
 * Font weight scale
 * Provides visual hierarchy and emphasis
 */
export const fontWeight = {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800, // Maximum emphasis
};
/**
 * Line height scale (unitless values)
 * Optimal for readability: 1.2-1.8 depending on context
 */
export const lineHeight = {
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 1.75,
    extra: 1.8, // Maximum readability, accessibility
};
/**
 * Letter spacing scale (em units)
 * Used for visual hierarchy and spacing refinement
 */
export const letterSpacing = {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em', // Maximum tracking (rare, emphasis)
};
/**
 * Pre-configured text styles
 * Use these for consistent text rendering across the app
 */
export const textStyles = {
    // Heading styles
    heading: {
        h1: {
            fontSize: '48px',
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            fontFamily: fontFamily.heading,
        },
        h2: {
            fontSize: '36px',
            fontWeight: 700,
            lineHeight: 1.3,
            letterSpacing: '-0.015em',
            fontFamily: fontFamily.heading,
        },
        h3: {
            fontSize: '30px',
            fontWeight: 700,
            lineHeight: 1.4,
            letterSpacing: '-0.01em',
            fontFamily: fontFamily.heading,
        },
        h4: {
            fontSize: '24px',
            fontWeight: 600,
            lineHeight: 1.4,
            fontFamily: fontFamily.heading,
        },
        h5: {
            fontSize: '20px',
            fontWeight: 600,
            lineHeight: 1.5,
            fontFamily: fontFamily.heading,
        },
        h6: {
            fontSize: '18px',
            fontWeight: 600,
            lineHeight: 1.5,
            fontFamily: fontFamily.heading,
        },
    },
    // Body text styles
    body: {
        lg: {
            fontSize: '18px',
            fontWeight: 400,
            lineHeight: 1.6,
            fontFamily: fontFamily.body,
        },
        base: {
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: 1.6,
            fontFamily: fontFamily.body,
        },
        sm: {
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: 1.5,
            fontFamily: fontFamily.body,
        },
        xs: {
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: 1.5,
            fontFamily: fontFamily.body,
        },
    },
    // Label and UI text styles
    label: {
        lg: {
            fontSize: '16px',
            fontWeight: 600,
            lineHeight: 1.5,
            fontFamily: fontFamily.body,
            letterSpacing: '0.025em',
        },
        base: {
            fontSize: '14px',
            fontWeight: 600,
            lineHeight: 1.5,
            fontFamily: fontFamily.body,
            letterSpacing: '0.025em',
        },
        sm: {
            fontSize: '12px',
            fontWeight: 600,
            lineHeight: 1.5,
            fontFamily: fontFamily.body,
            letterSpacing: '0.05em',
        },
    },
    // Code styles
    code: {
        inline: {
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: 1.5,
            fontFamily: fontFamily.mono,
            letterSpacing: '0em',
        },
        block: {
            fontSize: '13px',
            fontWeight: 400,
            lineHeight: 1.6,
            fontFamily: fontFamily.mono,
            letterSpacing: '0em',
        },
    },
    // Utility/helper styles
    caption: {
        fontSize: '12px',
        fontWeight: 500,
        lineHeight: 1.5,
        fontFamily: fontFamily.body,
        letterSpacing: '0.025em',
    },
    button: {
        fontSize: '14px',
        fontWeight: 600,
        lineHeight: 1.5,
        fontFamily: fontFamily.body,
        letterSpacing: '0.025em',
        textTransform: 'none',
    },
    // Accent text for emphasis
    accent: {
        fontSize: '14px',
        fontWeight: 700,
        lineHeight: 1.5,
        fontFamily: fontFamily.heading,
        letterSpacing: '0.025em',
    },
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
};
//# sourceMappingURL=typography.js.map