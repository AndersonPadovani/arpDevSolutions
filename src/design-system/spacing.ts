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
  0: '0px',       // No spacing, collapse
  1: '4px',       // Minimal
  2: '8px',       // Extra small
  3: '12px',      // Small
  4: '16px',      // Standard (most common)
  5: '20px',      // Medium
  6: '24px',      // Medium-large
  7: '28px',      // Large
  8: '32px',      // Large
  9: '36px',      // Extra large
  10: '40px',     // Extra large
  11: '44px',     // Maximum
  12: '48px',     // Maximum
};

/**
 * Common spacing combinations for quick reference
 */
export const spacingCombinations = {
  // Compact layouts (tight spacing)
  compact: {
    horizontal: spacing[2],  // 8px
    vertical: spacing[2],    // 8px
  },

  // Standard layouts (most common)
  standard: {
    horizontal: spacing[4],  // 16px
    vertical: spacing[4],    // 16px
  },

  // Relaxed layouts (breathing room)
  relaxed: {
    horizontal: spacing[6],  // 24px
    vertical: spacing[6],    // 24px
  },

  // Spacious layouts (maximum breathing room)
  spacious: {
    horizontal: spacing[8],  // 32px
    vertical: spacing[8],    // 32px
  },
};

/**
 * Component spacing guidelines
 * Recommended spacing values for specific components
 */
export const componentSpacing = {
  // Button padding (internal spacing)
  button: {
    sm: { horizontal: spacing[2], vertical: spacing[1] },    // 8px h, 4px v
    md: { horizontal: spacing[3], vertical: spacing[2] },    // 12px h, 8px v
    lg: { horizontal: spacing[4], vertical: spacing[2] },    // 16px h, 8px v
    xl: { horizontal: spacing[5], vertical: spacing[3] },    // 20px h, 12px v
  },

  // Input/Form field padding
  input: {
    sm: { horizontal: spacing[2], vertical: spacing[1] },    // 8px h, 4px v
    md: { horizontal: spacing[3], vertical: spacing[2] },    // 12px h, 8px v
    lg: { horizontal: spacing[4], vertical: spacing[3] },    // 16px h, 12px v
  },

  // Card/Box padding
  card: {
    sm: spacing[3],     // 12px
    md: spacing[4],     // 16px
    lg: spacing[6],     // 24px
    xl: spacing[8],     // 32px
  },

  // Container/Section spacing
  section: {
    sm: spacing[4],     // 16px (small sections)
    md: spacing[6],     // 24px (standard sections)
    lg: spacing[8],     // 32px (large sections)
    xl: spacing[12],    // 48px (extra large sections)
  },

  // Gap between flex/grid items
  gap: {
    xs: spacing[1],     // 4px
    sm: spacing[2],     // 8px
    md: spacing[4],     // 16px
    lg: spacing[6],     // 24px
    xl: spacing[8],     // 32px
  },

  // List item spacing
  list: {
    item: spacing[3],   // 12px between items
    nested: spacing[4], // 16px for nested items
  },

  // Modal/Dialog padding
  modal: {
    header: spacing[6],      // 24px
    body: spacing[6],        // 24px
    footer: spacing[6],      // 24px
    inset: spacing[8],       // 32px (around modal content)
  },

  // Navigation spacing
  nav: {
    item: spacing[3],   // 12px between nav items
    gap: spacing[2],    // 8px internal nav gap
  },
};

/**
 * Grid and layout spacing presets
 */
export const layoutSpacing = {
  // Sidebar width and spacing
  sidebar: {
    width: '280px',
    gapFromContent: spacing[6],  // 24px
  },

  // Page margins/padding
  page: {
    mobile: spacing[4],      // 16px on mobile
    tablet: spacing[6],      // 24px on tablet
    desktop: spacing[8],     // 32px on desktop
    wide: spacing[12],       // 48px on ultra-wide
  },

  // Grid column gaps
  grid: {
    tight: spacing[2],       // 8px
    standard: spacing[4],    // 16px
    loose: spacing[6],       // 24px
  },
};

/**
 * Responsive spacing adjustments
 * Scale spacing values based on viewport
 */
export const responsiveSpacing = {
  mobile: {
    section: spacing[4],     // 16px
    component: spacing[3],   // 12px
  },
  tablet: {
    section: spacing[6],     // 24px
    component: spacing[4],   // 16px
  },
  desktop: {
    section: spacing[8],     // 32px
    component: spacing[5],   // 20px
  },
};

/**
 * Utility function to get spacing value by key
 */
export const getSpacing = (key: keyof typeof spacing): string => {
  return spacing[key];
};

/**
 * Utility function to create spacing shorthand
 */
export const createSpacing = (
  vertical: keyof typeof spacing,
  horizontal?: keyof typeof spacing
): string => {
  const v = spacing[vertical];
  const h = horizontal !== undefined ? spacing[horizontal] : v;
  return `${v} ${h}`;
};

/**
 * Type definitions for spacing usage
 */
export type SpacingValue = keyof typeof spacing;
export type ComponentSize = 'sm' | 'md' | 'lg' | 'xl';
