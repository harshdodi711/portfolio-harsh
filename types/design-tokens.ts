/**
 * Design Tokens Type Definitions
 * Provides TypeScript support for the premium luxury design system
 */

export type DesignTokenColor =
  | 'background' | 'foreground'
  | 'card' | 'card-foreground'
  | 'popover' | 'popover-foreground'
  | 'primary' | 'primary-foreground'
  | 'secondary' | 'secondary-foreground'
  | 'muted' | 'muted-foreground'
  | 'accent' | 'accent-foreground'
  | 'destructive' | 'destructive-foreground'
  | 'border' | 'input' | 'ring';

export type GoldShade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;
export type BronzeShade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
export type CopperShade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800;
export type SilverShade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
export type RoseGoldShade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800;
export type NavyShade = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950;

export type SpacingToken =
  | '0' | 'px' | '0.5' | '1' | '1.5' | '2' | '2.5' | '3' | '3.5' | '4' | '5'
  | '6' | '7' | '8' | '9' | '10' | '11' | '12' | '14' | '16' | '20' | '24'
  | '28' | '32' | '36' | '40' | '44' | '48' | '52' | '56' | '60' | '64'
  | '72' | '80' | '96';

export type RadiusToken =
  | 'none' | 'sm' | 'base' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
  | 'luxury-sm' | 'luxury-md' | 'luxury-lg' | 'luxury-xl';

export type ShadowToken =
  | 'sm' | 'base' | 'md' | 'lg' | 'xl' | '2xl' | 'inner'
  | 'luxury-sm' | 'luxury-md' | 'luxury-lg' | 'luxury-xl'
  | 'gold-glow' | 'gold-glow-strong' | 'bronze-glow' | 'rosegold-glow';

export type FontFamily = 'display' | 'body' | 'tech';
export type FontWeight =
  | 'thin' | 'extralight' | 'light' | 'normal' | 'medium'
  | 'semibold' | 'bold' | 'extrabold' | 'black';

export type AnimationDuration =
  | '75' | '100' | '150' | '200' | '300' | '500' | '700' | '1000';

export type EasingFunction =
  | 'linear' | 'in' | 'out' | 'in-out'
  | 'luxury' | 'luxury-in' | 'luxury-out' | 'luxury-bounce' | 'luxury-elastic';

/**
 * Helper function to get HSL color value for metallic tones
 */
export const metallicColors = {
  gold: (shade: GoldShade = 500) => `var(--gold-${shade})`,
  bronze: (shade: BronzeShade = 500) => `var(--bronze-${shade})`,
  copper: (shade: CopperShade = 500) => `var(--copper-${shade})`,
  silver: (shade: SilverShade = 500) => `var(--silver-${shade})`,
  rosegold: (shade: RoseGoldShade = 500) => `var(--rosegold-${shade})`,
  navy: (shade: NavyShade = 900) => `var(--navy-${shade})`,
} as const;

/**
 * Design token utility functions for CSS-in-JS
 */
export const tokens = {
  color: (color: DesignTokenColor, opacity?: number) => {
    const value = `var(--${color})`;
    return opacity ? `hsl(${value} / ${opacity})` : `hsl(${value})`;
  },

  spacing: (size: SpacingToken) => `var(--spacing-${size})`,

  radius: (radius: RadiusToken) => `var(--radius-${radius}`,

  shadow: (shadow: ShadowToken) => `var(--shadow-${shadow}`,

  fontFamily: (family: FontFamily) => `var(--font-${family})`,

  duration: (ms: AnimationDuration) => `var(--duration-${ms}`,

  easing: (ease: EasingFunction) => `var(--ease-${ease}`,
} as const;

/**
 * Custom CSS utility classes mapping
 */
export const luxuryClasses = {
  // Typography
  fontDisplay: 'font-display',
  fontTech: 'font-tech',
  trackingLuxury: 'tracking-luxury',

  // Glass effects
  glassCard: 'glass-card',
  glassCardHover: 'glass-card-hover',

  // Text gradients
  textGradientLuxury: 'text-gradient-luxury',
  textGradientPremium: 'text-gradient-premium',
  textGradientChampagne: 'text-gradient-champagne',
  textGradientBronze: 'text-gradient-bronze',
  textGradientRosegold: 'text-gradient-rosegold',

  // Borders
  luxuryBorder: 'luxury-border',
  luxuryBorderAnimated: 'luxury-border-animated',

  // Buttons
  btnLuxury: 'btn-luxury',
  btnLuxuryOutline: 'btn-luxury-outline',

  // Effects
  shimmer: 'shimmer',
  textGlow: 'text-glow',
  textGlowSubtle: 'text-glow-subtle',
  goldGlow: 'gold-glow',
  goldGlowStrong: 'gold-glow-strong',

  // Decorative
  goldUnderline: 'gold-underline',
  iconGold: 'icon-gold',

  // Links
  linkGold: 'link-gold',

  // Dividers
  dividerGold: 'divider-gold',
  dividerVerticalGold: 'divider-vertical-gold',

  // Badges
  badgeGold: 'badge-gold',
  badgeBronze: 'badge-bronze',
  badgeRosegold: 'badge-rosegold',

  // Backgrounds
  bgGoldGradient: 'bg-gold-gradient',
  bgBronzeGradient: 'bg-bronze-gradient',
  bgRosegoldGradient: 'bg-rosegold-gradient',

  // Container
  containerLuxury: 'container-luxury',
} as const;

/**
 * Theme configuration for consistent theming
 */
export const theme = {
  colors: {
    primary: 'gold',
    secondary: 'bronze',
    accent: 'rosegold',
    background: 'navy',
  },

  gradients: {
    gold: ['gold-700', 'gold-500', 'gold-400'] as const,
    bronze: ['bronze-700', 'bronze-500', 'bronze-400'] as const,
    rosegold: ['rosegold-700', 'rosegold-500', 'rosegold-400'] as const,
  },

  shadows: {
    default: 'luxury-md',
    hover: 'luxury-lg',
    glow: 'gold-glow',
  },

  animations: {
    default: '300',
    fast: '150',
    slow: '500',
  },

  easing: {
    default: 'luxury',
    in: 'luxury-in',
    out: 'luxury-out',
  },
} as const;
