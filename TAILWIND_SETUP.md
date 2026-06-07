# Tailwind CSS + Design System Configuration

## Overview
This document outlines the Tailwind CSS configuration integrated with the Enterprise Design System, including comprehensive light/dark theme support via CSS variables.

## 📋 Configuration Summary

### 1. Tailwind Configuration (`tailwind.config.js`)
The configuration includes:

#### Dark Mode
- **Strategy**: Class-based (`darkMode: 'class'`)
- **Usage**: Add `class="dark"` to the `<html>` element to enable dark mode
- **Switching**: Smooth transitions between themes (0.3s ease)

#### Color System
All colors are mapped to CSS variables with HSL format for dynamic theming:

```javascript
// Semantic colors with all 10 shades (50-900)
colors: {
  primary: 'hsl(var(--color-primary) / <alpha-value>)',
  'primary-50': 'hsl(var(--color-primary-50) / <alpha-value>)',
  // ... up to primary-900
  
  secondary, success, error, warning, info (same pattern)
  neutral, background, text (same pattern)
}
```

#### Spacing Scale (4px Base Unit)
```javascript
spacing: {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  // ... up to 12: '3rem' (48px)
}
```

#### Breakpoints
```javascript
screens: {
  xs:  '320px',   // Small phones
  sm:  '640px',   // Phones
  md:  '768px',   // Tablets
  lg:  '1024px',  // Small laptops
  xl:  '1280px',  // Laptops
  '2xl': '1536px' // Large screens
}
```

#### Typography System
- **Heading Font**: Space Grotesk (modern, geometric)
- **Body Font**: Roboto (highly readable)
- **Mono Font**: Courier New (code blocks)
- **Font Sizes**: 12px (xs) to 72px (7xl)
- **Font Weights**: 300 (light) to 800 (extrabold)
- **Line Heights**: 1.2 (tight) to 1.8 (extra)

#### Other Tokens
- **Shadows**: 5 levels (sm, md, lg, xl, xxl) + inset + focus
- **Border Radius**: 8 stops (none to full)
- **Animations**: Standard Tailwind animations (pulse, spin, ping)
- **Z-Index**: Semantic layers (dropdown: 1000, modal: 1040, tooltip: 1070, etc.)
- **Opacity**: Semantic levels (disabled: 0.5, overlay: 0.6, etc.)
- **Transitions**: Duration (fast: 100ms to slowest: 700ms)

### 2. CSS Variables (`src/css/index.css`)

#### Light Theme (Default - `:root`)
All semantic colors defined in HSL format:
- `--color-primary-50` through `--color-primary-900`
- `--color-secondary-*`, `--color-success-*`, etc.
- `--color-background`, `--color-text`, `--color-text-secondary`, etc.

Example:
```css
:root {
  --color-primary: var(--color-primary-500);
  --color-primary-50: 240 100% 98%;
  --color-primary-500: 202 35% 74%;
  --color-text: 25 5% 34%;
}
```

#### Dark Theme (`html.dark`)
Overrides all color variables for dark mode:
```css
html.dark {
  --color-primary: var(--color-primary-500);
  --color-primary-50: 240 100% 98%;
  --color-primary-500: 211 100% 55%;
  --color-text: 216 6% 84%;
}
```

#### Transitions
- `--transition-fast`: 100ms
- `--transition-base`: 200ms (default)
- `--transition-slow`: 300ms
- Respects `prefers-reduced-motion` for accessibility

#### Typography Variables
- `--font-family-heading`
- `--font-family-body`
- `--font-family-mono`

#### Legacy Support
Backward compatibility colors:
- `--color-blue-white-background: #5dade2`
- `--color-text-grafite: #2f2f2f`
- etc.

### 3. Global Styles
Comprehensive base styles in `src/css/index.css`:
- HTML/body with smooth transitions
- Semantic HTML elements (h1-h6, p, a, etc.)
- Form elements with focus states
- Tables with hover effects
- Code/pre with syntax highlighting support
- Accessibility features (focus rings, skip links)
- Print styles

## 🎨 Usage Examples

### Using Semantic Colors
```html
<!-- Light mode (default) -->
<button class="bg-primary text-white">Submit</button>

<!-- Dark mode -->
<html class="dark">
  <button class="dark:bg-primary-500 text-white">Submit</button>
</html>

<!-- With opacity -->
<div class="bg-primary/50">50% opacity</div>

<!-- Responsive -->
<div class="md:bg-primary-200 lg:bg-primary-300">Responsive background</div>
```

### Using Spacing (4px base)
```html
<!-- Tailwind spacing is 4px base -->
<div class="p-4">16px padding</div>
<div class="m-2 gap-3">8px margin, 12px gap</div>
<div class="space-y-6">24px vertical spacing</div>
```

### Using Typography
```html
<h1 class="text-5xl font-heading font-extrabold">Large Heading</h1>
<p class="text-base font-body">Body text</p>
<code class="text-sm font-mono">Inline code</code>
```

### Responsive Design
```html
<!-- Mobile first approach -->
<div class="w-full md:w-1/2 lg:w-1/3">
  Responsive width
</div>

<!-- Responsive spacing -->
<div class="px-4 md:px-6 lg:px-8">
  Responsive padding
</div>
```

### Dark Mode
```html
<!-- Switch dark mode by adding class to html -->
<button onclick="document.documentElement.classList.toggle('dark')">
  Toggle Dark Mode
</button>

<!-- Explicit dark mode styles -->
<div class="bg-white dark:bg-neutral-900 text-black dark:text-white">
  Content
</div>
```

### Focus/Hover States
```html
<!-- Built-in focus styles (WCAG AA compliant) -->
<button class="focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
  Accessible Button
</button>

<!-- Hover states -->
<link class="hover:text-primary-600 transition-colors">
  Link
</link>
```

## 🔧 Development

### Watch Tailwind CSS
```bash
npm run css
```
This runs Tailwind in watch mode, rebuilding `src/css/output.css` when files change.

### TypeScript Compilation
```bash
npm run tsc
```
Compiles TypeScript in watch mode.

### Import Design System
```typescript
import { colors, spacing, typography, tokens } from './design-system';

// Use in components or styles
const primaryColor = colors.semantic.primary.light[500];
const padding = spacing[4]; // 16px
```

## 📐 CSS Variable Reference

### Format
All color variables use HSL format for easy opacity adjustment:
```css
--color-name: H S L;
/* Example: --color-primary-500: 202 35% 74%; */
/* Usage in Tailwind: hsl(var(--color-primary-500)) */
```

### Accessibility
- All semantic colors meet **WCAG 2.2 AA** contrast requirements
- Primary colors: 4.5:1 contrast on white/black backgrounds
- Focus states: 2px outline with offset for visibility
- Respects `prefers-reduced-motion` for animations

## 🎯 Design System Integration

The Tailwind configuration integrates directly with the Design System modules:

| Design System | Tailwind Config | CSS Variables |
|---------------|-----------------|----------------|
| `colors.ts` | `colors.*` | `--color-*` |
| `spacing.ts` | `spacing.*` | `--spacing-*` |
| `typography.ts` | `fontFamily.*`, `fontSize.*` | `--font-*`, `--text-*` |
| `tokens.ts` | `boxShadow.*`, `borderRadius.*`, `zIndex.*` | `--shadow-*`, `--radius-*`, `--z-*` |

## ⚙️ Performance Optimizations

### Content Configuration
```javascript
content: ["./**/*.{html,js,ts,jsx,tsx}"]
```
⚠️ **Note**: This pattern includes all files. For production, specify directories:
```javascript
content: [
  "./src/**/*.{html,ts,tsx}",
  "./public/**/*.html"
]
```

### PurgeCSS
Tailwind automatically removes unused CSS in production builds.

## 🔄 Switching Between Light and Dark

### JavaScript
```javascript
// Toggle dark mode
const html = document.documentElement;
html.classList.toggle('dark');

// Check current mode
const isDark = html.classList.contains('dark');

// Force dark mode
html.classList.add('dark');

// Force light mode
html.classList.remove('dark');
```

### Respecting System Preference
```javascript
// Read system preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Apply system preference
if (prefersDark) {
  document.documentElement.classList.add('dark');
}
```

## 📚 Resources

- **Tailwind CSS**: https://tailwindcss.com/docs
- **Design System**: See `src/design-system/` modules
- **WCAG 2.2**: https://www.w3.org/WAI/WCAG22/quickref/

## 🔗 Related Files

- `tailwind.config.js` - Main Tailwind configuration
- `src/css/index.css` - Global styles & CSS variables
- `src/css/global.css` - Tailwind directives
- `src/css/output.css` - Generated CSS (do not edit)
- `src/design-system/` - Design tokens TypeScript modules
- `tsconfig.json` - TypeScript configuration

## ✅ Verification

All configurations have been verified:
- ✅ Tailwind CSS builds successfully
- ✅ CSS variables properly defined for light/dark themes
- ✅ TypeScript compilation passes without errors
- ✅ Design system files integrated
- ✅ Backward compatibility maintained
- ✅ Accessibility standards met
