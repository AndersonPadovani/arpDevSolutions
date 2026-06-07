/**
 * Enterprise Design System - Design Tokens
 *
 * This module defines design tokens including:
 * - Shadow system (elevation levels: sm, md, lg, xl, xxl)
 * - Border radius (sm, md, lg, xl, full)
 * - Animations (durations, timing functions, keyframes)
 * - Z-index layers (consistent stacking context)
 * - Opacity levels (for semantic transparency)
 * - Transitions (pre-configured for common effects)
 *
 * Design Philosophy:
 * - Consistent elevation system for depth perception
 * - Accessible animations with reduced-motion support
 * - Semantic z-index prevents stacking conflicts
 */

/**
 * Shadow system (elevation-based)
 * Provides depth and visual hierarchy
 */
export const shadows = {
  // Minimal, subtle elevation (1px)
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',

  // Small elevation (2px)
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',

  // Medium elevation (4px)
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',

  // Large elevation (8px)
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',

  // Extra large elevation (16px)
  xxl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',

  // Inset shadow for depth effect
  inset: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',

  // Focus ring shadow (outline effect)
  focus: '0 0 0 3px rgba(67, 140, 189, 0.1), 0 0 0 6px rgba(67, 140, 189, 0.3)',

  // None (reset)
  none: 'none',
};

/**
 * Border radius scale
 * Controls roundness of elements for brand consistency
 */
export const borderRadius = {
  none: '0px',        // Square corners (rare)
  sm: '4px',          // Minimal rounding
  md: '8px',          // Standard rounding (most common)
  lg: '12px',         // More rounded (cards, modals)
  xl: '16px',         // Extra rounded (featured elements)
  '2xl': '20px',      // Very rounded
  '3xl': '24px',      // Maximum rounding
  full: '9999px',     // Fully rounded (pills, circles)
};

/**
 * Animation durations (milliseconds)
 * Balanced between responsiveness and smoothness
 */
export const animationDuration = {
  fast: '100ms',      // UI feedback, quick animations
  base: '200ms',      // Standard animations (default)
  slow: '300ms',      // Prominent animations
  slower: '500ms',    // Entrance/exit animations
  slowest: '700ms',   // Large transitions, modals
};

/**
 * Animation timing functions (easing)
 * Pre-configured for common animation types
 */
export const animationTiming = {
  // Linear (no easing, constant speed)
  linear: 'linear',

  // Ease in (slow start, fast end)
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',

  // Ease out (fast start, slow end) - most common
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',

  // Ease in-out (slow start and end, fast middle)
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',

  // Material Design ease
  materialEase: 'cubic-bezier(0.4, 0, 0.2, 1)',

  // Bouncy animation
  bouncy: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',

  // Spring-like animation
  spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',

  // Smooth, elegant ease
  smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
};

/**
 * Pre-configured transitions
 * Ready-to-use animation combinations
 */
export const transitions = {
  // Quick color/opacity changes
  fast: `all ${animationDuration.fast} ${animationTiming.easeOut}`,

  // Standard interactions
  base: `all ${animationDuration.base} ${animationTiming.easeOut}`,

  // Prominent UI changes
  slow: `all ${animationDuration.slow} ${animationTiming.easeOut}`,

  // Entrance/exit animations
  slower: `all ${animationDuration.slower} ${animationTiming.easeOut}`,

  // Specific property transitions
  color: `color ${animationDuration.base} ${animationTiming.easeOut}`,
  background: `background-color ${animationDuration.base} ${animationTiming.easeOut}`,
  opacity: `opacity ${animationDuration.base} ${animationTiming.easeOut}`,
  transform: `transform ${animationDuration.base} ${animationTiming.easeOut}`,
  boxShadow: `box-shadow ${animationDuration.base} ${animationTiming.easeOut}`,
  borderColor: `border-color ${animationDuration.base} ${animationTiming.easeOut}`,
};

/**
 * Z-index layers (stacking context)
 * Prevents z-index conflicts by using semantic layers
 */
export const zIndex = {
  hide: -1,           // Behind other content
  base: 0,            // Default layer
  dropdown: 1000,     // Dropdowns, popovers
  sticky: 1020,       // Sticky headers, footers
  fixed: 1030,        // Fixed navigation, floating actions
  modal: 1040,        // Modal backgrounds
  modalContent: 1050, // Modal content
  tooltip: 1070,      // Tooltips (on top of everything)
  notification: 1080, // Notifications, alerts
  max: 2147483647,    // Maximum z-index (fallback)
};

/**
 * Opacity levels
 * For semantic transparency and accessibility
 */
export const opacity = {
  disabled: 0.5,      // Disabled state (50% opacity)
  hover: 0.8,         // Hover state darkening
  focus: 0.9,         // Focus state lightening
  skeleton: 0.15,     // Loading skeleton placeholder
  divider: 0.1,       // Border/divider lines
  overlay: 0.6,       // Modal overlay/backdrop
  invisible: 0,       // Hidden but accessible
  visible: 1,         // Fully visible
};

/**
 * Transition properties for accessibility
 * Respects prefers-reduced-motion
 */
export const accessibleTransitions = {
  // No animation for users who prefer reduced motion
  noMotion: 'none',

  // Minimal animation respecting preferences
  safe: `all ${animationDuration.fast} ${animationTiming.linear}`,

  // For focus states (always shown for accessibility)
  focus: `box-shadow ${animationDuration.base} ${animationTiming.easeOut}`,
};

/**
 * Breakpoints for responsive design
 * Aligned with Tailwind CSS defaults but configurable
 */
export const breakpoints = {
  xs: '320px',        // Small phones
  sm: '640px',        // Phones
  md: '768px',        // Tablets
  lg: '1024px',       // Small laptops
  xl: '1280px',       // Laptops
  '2xl': '1536px',    // Large screens
};

/**
 * Media query helpers
 */
export const mediaQueries = {
  mobile: '@media (max-width: 639px)',
  tablet: '@media (min-width: 640px) and (max-width: 1023px)',
  desktop: '@media (min-width: 1024px)',
  wide: '@media (min-width: 1280px)',
  ultraWide: '@media (min-width: 1536px)',
  reduceMotion: '@media (prefers-reduced-motion: reduce)',
  highContrast: '@media (prefers-contrast: more)',
  darkMode: '@media (prefers-color-scheme: dark)',
  lightMode: '@media (prefers-color-scheme: light)',
};

/**
 * CSS Custom Properties (CSS Variables)
 * For use in stylesheets
 */
export const tokensCSSVariables = {
  '--shadow-sm': shadows.sm,
  '--shadow-md': shadows.md,
  '--shadow-lg': shadows.lg,
  '--shadow-xl': shadows.xl,
  '--shadow-xxl': shadows.xxl,
  '--radius-sm': borderRadius.sm,
  '--radius-md': borderRadius.md,
  '--radius-lg': borderRadius.lg,
  '--radius-xl': borderRadius.xl,
  '--radius-full': borderRadius.full,
  '--duration-fast': animationDuration.fast,
  '--duration-base': animationDuration.base,
  '--duration-slow': animationDuration.slow,
  '--z-dropdown': String(zIndex.dropdown),
  '--z-modal': String(zIndex.modal),
  '--z-tooltip': String(zIndex.tooltip),
};

/**
 * Common focus ring style
 * WCAG 2.2 AA compliant focus indicator
 */
export const focusRing = {
  // Standard outline (not hidden)
  outline: `
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 2px white, 0 0 0 4px #438CBD;
  `,

  // For dark backgrounds
  outlineDark: `
    outline: 2px solid transparent;
    outline-offset: 2px;
    box-shadow: 0 0 0 2px black, 0 0 0 4px #5DADE2;
  `,

  // Using box-shadow only (alternative)
  shadow: `box-shadow: ${shadows.focus}`,
};

/**
 * Type definitions for token usage
 */
export type ShadowSize = keyof typeof shadows;
export type BorderRadiusSize = keyof typeof borderRadius;
export type AnimationDurationSize = keyof typeof animationDuration;
export type ZIndexLayer = keyof typeof zIndex;
export type BreakpointSize = keyof typeof breakpoints;
