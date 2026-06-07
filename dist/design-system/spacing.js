/**
 * Enterprise Design System - Spacing Scale
 *
 * This module defines the spacing system using a 4px base unit.
 * All spacing values are multiples of 4px, ensuring visual consistency.
 *
 * Spacing Scale:
 * - 4px (1 unit) - minimum, small gaps
 * - 8px (2 units) - small spacing
 * - 12px (3 units) - small-medium
 * - 16px (4 units) - standard
 * - 20px (5 units) - medium
 * - 24px (6 units) - medium-large
 * - 28px (7 units) - large
 * - 32px (8 units) - large
 * - 36px (9 units) - extra large
 * - 40px (10 units) - extra large
 * - 44px (11 units) - maximum
 * - 48px (12 units) - maximum
 *
 * Usage:
 * - Margins: spacing between components
 * - Padding: internal component spacing
 * - Gaps: space between flex/grid items
 * - Heights/Widths: for precise sizing
 */
/**
 * Spacing scale definition
 * All values are in pixels, multiples of 4px
 */
export const spacing = {
    0: '0px',
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    5: '20px',
    6: '24px',
    7: '28px',
    8: '32px',
    9: '36px',
    10: '40px',
    11: '44px',
    12: '48px', // Maximum
};
/**
 * Common spacing combinations for quick reference
 */
export const spacingCombinations = {
    // Compact layouts (tight spacing)
    compact: {
        horizontal: spacing[2],
        vertical: spacing[2], // 8px
    },
    // Standard layouts (most common)
    standard: {
        horizontal: spacing[4],
        vertical: spacing[4], // 16px
    },
    // Relaxed layouts (breathing room)
    relaxed: {
        horizontal: spacing[6],
        vertical: spacing[6], // 24px
    },
    // Spacious layouts (maximum breathing room)
    spacious: {
        horizontal: spacing[8],
        vertical: spacing[8], // 32px
    },
};
/**
 * Component spacing guidelines
 * Recommended spacing values for specific components
 */
export const componentSpacing = {
    // Button padding (internal spacing)
    button: {
        sm: { horizontal: spacing[2], vertical: spacing[1] },
        md: { horizontal: spacing[3], vertical: spacing[2] },
        lg: { horizontal: spacing[4], vertical: spacing[2] },
        xl: { horizontal: spacing[5], vertical: spacing[3] }, // 20px h, 12px v
    },
    // Input/Form field padding
    input: {
        sm: { horizontal: spacing[2], vertical: spacing[1] },
        md: { horizontal: spacing[3], vertical: spacing[2] },
        lg: { horizontal: spacing[4], vertical: spacing[3] }, // 16px h, 12px v
    },
    // Card/Box padding
    card: {
        sm: spacing[3],
        md: spacing[4],
        lg: spacing[6],
        xl: spacing[8], // 32px
    },
    // Container/Section spacing
    section: {
        sm: spacing[4],
        md: spacing[6],
        lg: spacing[8],
        xl: spacing[12], // 48px (extra large sections)
    },
    // Gap between flex/grid items
    gap: {
        xs: spacing[1],
        sm: spacing[2],
        md: spacing[4],
        lg: spacing[6],
        xl: spacing[8], // 32px
    },
    // List item spacing
    list: {
        item: spacing[3],
        nested: spacing[4], // 16px for nested items
    },
    // Modal/Dialog padding
    modal: {
        header: spacing[6],
        body: spacing[6],
        footer: spacing[6],
        inset: spacing[8], // 32px (around modal content)
    },
    // Navigation spacing
    nav: {
        item: spacing[3],
        gap: spacing[2], // 8px internal nav gap
    },
};
/**
 * Grid and layout spacing presets
 */
export const layoutSpacing = {
    // Sidebar width and spacing
    sidebar: {
        width: '280px',
        gapFromContent: spacing[6], // 24px
    },
    // Page margins/padding
    page: {
        mobile: spacing[4],
        tablet: spacing[6],
        desktop: spacing[8],
        wide: spacing[12], // 48px on ultra-wide
    },
    // Grid column gaps
    grid: {
        tight: spacing[2],
        standard: spacing[4],
        loose: spacing[6], // 24px
    },
};
/**
 * Responsive spacing adjustments
 * Scale spacing values based on viewport
 */
export const responsiveSpacing = {
    mobile: {
        section: spacing[4],
        component: spacing[3], // 12px
    },
    tablet: {
        section: spacing[6],
        component: spacing[4], // 16px
    },
    desktop: {
        section: spacing[8],
        component: spacing[5], // 20px
    },
};
/**
 * Utility function to get spacing value by key
 */
export const getSpacing = (key) => {
    return spacing[key];
};
/**
 * Utility function to create spacing shorthand
 */
export const createSpacing = (vertical, horizontal) => {
    const v = spacing[vertical];
    const h = horizontal !== undefined ? spacing[horizontal] : v;
    return `${v} ${h}`;
};
//# sourceMappingURL=spacing.js.map