/**
 * Design System Tokens
 *
 * This file is the single source of truth for all design tokens.
 * Tokens are organized into semantic categories and use scale-based values.
 *
 * Usage:
 * - Import tokens directly: `import { colors, spacing } from '@/design-system/tokens'`
 * - Use in Tailwind: `className="bg-primary text-content-primary p-lg"`
 * - Use as CSS variables: `style={{ color: 'var(--color-primary)' }}`
 */

// ============================================================================
// PRIMITIVE COLORS - Raw color values (base palette)
// ============================================================================

const primitiveColors = {
  // ExpatDE Signal Orange — Primary brand accent ("The Record" design system)
  accent: {
    400: "#BE3A0E", // Action / primary fill (matches ExpatDE --color-action)
    500: "#982D08", // Action hover (matches ExpatDE --color-action-hover)
    highlight: "#D9491A", // Focus rings & highlight rules
    soft: "#FBEFE9", // Soft orange wash
  },

  // Warm Paper & Ink — ExpatDE neutral palette
  paper: {
    50: "#FCFBF9", // Main paper canvas (ExpatDE --color-paper)
    100: "#F4F1EB", // Paper deep / muted surface (ExpatDE --color-surface)
    200: "#E3DFD7", // Subtle hairline border (ExpatDE --color-border)
    300: "#D6D0C5", // Default border
    400: "#B8B1A5", // Strong border (ExpatDE --color-border-strong)
    500: "#6E675C", // Light/muted ink (ExpatDE --color-text-light, 5.0:1 on paper)
    600: "#4B463E", // Soft ink (ExpatDE --color-ink-soft)
    900: "#14120F", // Deep ink (ExpatDE --color-ink)
  },

  // True White (cards lift cleanly off warm #FCFBF9 paper)
  white: "#FFFFFF",

  // Feedback colors
  red: {
    500: "#B3261E", // ExpatDE --color-danger
  },

  green: {
    500: "#1F7A4C", // Muted editorial success
  },

  yellow: {
    500: "#B4690E", // Warm amber warning
  },

  blue: {
    500: "#2B5B84", // Editorial slate-blue info
  },
} as const;

// ============================================================================
// SEMANTIC COLORS - Purpose-driven color tokens
// ============================================================================

export const colors = {
  // Brand/Primary colors
  primary: {
    DEFAULT: primitiveColors.accent[400],
    hover: primitiveColors.accent[500],
    foreground: primitiveColors.white, // Text on primary bg
  },

  // Surface/Background colors
  surface: {
    page: primitiveColors.paper[50], // Warm paper canvas (#FCFBF9)
    card: primitiveColors.white, // True white card surface
    elevated: primitiveColors.paper[100], // Warm paper-deep surface (#F4F1EB)
  },

  // Content/Text colors
  content: {
    primary: primitiveColors.paper[900], // Deep ink (#14120F)
    secondary: primitiveColors.paper[600], // Soft ink (#4B463E)
    tertiary: primitiveColors.paper[500], // Light ink (#6E675C)
    muted: primitiveColors.paper[500], // Muted ink (#6E675C)
    inverse: primitiveColors.white, // Text on dark/accent backgrounds
  },

  // Border colors
  border: {
    subtle: primitiveColors.paper[200], // Hairline warm border (#E3DFD7)
    DEFAULT: primitiveColors.paper[200], // Default warm border (#E3DFD7)
    strong: primitiveColors.paper[400], // Strong warm border (#B8B1A5)
    interactive: primitiveColors.accent[400], // Signal orange interactive border
  },

  // Interactive elements
  interactive: {
    link: primitiveColors.accent[400],
    "link-hover": primitiveColors.accent[500],
  },

  // Feedback colors
  feedback: {
    error: primitiveColors.red[500],
    success: primitiveColors.green[500],
    warning: primitiveColors.yellow[500],
    info: primitiveColors.blue[500],
  },

  // Component-specific (for backward compatibility with your existing setup)
  checkbox: {
    border: primitiveColors.paper[400],
    checked: primitiveColors.accent[400],
  },
} as const;

// ============================================================================
// SPACING SCALE - Consistent spacing values
// ============================================================================

export const spacing = {
  "0": "0",
  "1": "4px", // 0.25rem
  "2": "8px", // 0.5rem  - xs
  "3": "12px", // 0.75rem - sm
  "4": "16px", // 1rem    - md
  "5": "20px", // 1.25rem
  "6": "24px", // 1.5rem  - lg
  "7": "28px", // 1.75rem
  "8": "32px", // 2rem    - xl
  "10": "40px", // 2.5rem  - 2xl
  "12": "48px", // 3rem    - 3xl
  "16": "64px", // 4rem    - 4xl
  "20": "80px", // 5rem    - 5xl

  // Semantic spacing aliases
  xs: "8px",
  sm: "12px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  "2xl": "40px",
  "3xl": "48px",
  "4xl": "64px",
  "5xl": "80px",
} as const;

// ============================================================================
// RADII - Border radius values
// ============================================================================

export const radii = {
  none: "0",
  sm: "4px",
  DEFAULT: "8px", // Default for inputs, buttons
  md: "8px",
  lg: "12px", // Cards
  xl: "16px",
  "2xl": "24px",
  full: "9999px", // Fully rounded (pills, avatars)
} as const;

// ============================================================================
// SHADOWS - Box shadow values
// ============================================================================

export const shadows = {
  none: "none",
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  DEFAULT: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
  "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)",

  // Semantic shadows
  card: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
  cardHover:
    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
  button: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  modal: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
} as const;

// ============================================================================
// TYPOGRAPHY - Font families, sizes, weights, line heights
// ============================================================================

export const typography = {
  // Font families (synced with ExpatDE "The Record")
  fontFamily: {
    sans: 'var(--font-schibsted-grotesk), system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: 'var(--font-fraunces), "Iowan Old Style", Georgia, serif',
    mono: 'var(--font-jetbrains-mono), ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  },

  // Font sizes with corresponding line heights
  fontSize: {
    xs: { size: "12px", lineHeight: "16px" }, // 0.75rem / 1rem
    sm: { size: "14px", lineHeight: "20px" }, // 0.875rem / 1.25rem
    base: { size: "16px", lineHeight: "24px" }, // 1rem / 1.5rem
    lg: { size: "18px", lineHeight: "28px" }, // 1.125rem / 1.75rem
    xl: { size: "20px", lineHeight: "28px" }, // 1.25rem / 1.75rem
    "2xl": { size: "24px", lineHeight: "32px" }, // 1.5rem / 2rem
    "3xl": { size: "30px", lineHeight: "36px" }, // 1.875rem / 2.25rem
    "4xl": { size: "36px", lineHeight: "40px" }, // 2.25rem / 2.5rem
    "5xl": { size: "48px", lineHeight: "1" }, // 3rem / 1
    "6xl": { size: "60px", lineHeight: "1" }, // 3.75rem / 1
    "7xl": { size: "72px", lineHeight: "1" }, // 4.5rem / 1
  },

  // Font weights
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },

  // Letter spacing
  letterSpacing: {
    tight: "-0.025em",
    normal: "0",
    wide: "0.025em",
  },
} as const;

// ============================================================================
// Z-INDEX - Stacking order
// ============================================================================

export const zIndex = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const;

// ============================================================================
// COMPONENT-SPECIFIC DIMENSIONS (mapped to semantic tokens)
// ============================================================================

export const dimensions = {
  // Component heights
  height: {
    input: "48px", // maps to spacing['12']
    button: "48px", // maps to spacing['12']
    buttonSm: "36px",
    buttonLg: "56px",
    checkbox: "20px", // maps to spacing['5']
    navbar: "64px",
  },

  // Component widths
  width: {
    card: "440px",
    containerSm: "640px",
    containerMd: "768px",
    containerLg: "1024px",
    containerXl: "1280px",
  },

  // Breakpoints (for reference, Tailwind already handles these)
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
} as const;

// ============================================================================
// COMPLETE THEME OBJECT - Everything in one place
// ============================================================================

export const theme = {
  colors,
  spacing,
  radii,
  shadows,
  typography,
  zIndex,
  dimensions,
} as const;

// ============================================================================
// TYPE EXPORTS - For TypeScript autocomplete and type safety
// ============================================================================

export type Colors = typeof colors;
export type Spacing = typeof spacing;
export type Radii = typeof radii;
export type Shadows = typeof shadows;
export type Typography = typeof typography;
export type ZIndex = typeof zIndex;
export type Dimensions = typeof dimensions;
export type Theme = typeof theme;
