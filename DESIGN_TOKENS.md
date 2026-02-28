# Premium Luxury Design Tokens

A comprehensive design system built with premium luxury aesthetics, featuring metallic tones (Gold, Bronze, Rose Gold, Silver, Copper) and sophisticated typography.

## 🎨 Color Palette

### Metallic Finishes

#### Gold Tones
```tsx
// Usage examples
<div className="bg-[hsl(var(--gold-500))]"> {/* Primary Gold */}
<div className="bg-[hsl(var(--gold-300))]"> {/* Soft Gold */}
<div className="bg-[hsl(var(--gold-700))]"> {/* Deep Gold */}
```

Available shades: `50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950`

#### Bronze Tones
```tsx
<div className="bg-[hsl(var(--bronze-500))]"> {/* Bronze */}
```

Available shades: `50, 100, 200, 300, 400, 500, 600, 700, 800, 900`

#### Rose Gold Tones
```tsx
<div className="bg-[hsl(var(--rosegold-500))]"> {/* Rose Gold */}
```

Available shades: `50, 100, 200, 300, 400, 500, 600, 700, 800`

#### Copper Tones
```tsx
<div className="bg-[hsl(var(--copper-500))]"> {/* Copper */}
```

Available shades: `50, 100, 200, 300, 400, 500, 600, 700, 800`

#### Silver/Platinum Tones
```tsx
<div className="bg-[hsl(var(--silver-500))]"> {/* Silver */}
```

Available shades: `50, 100, 200, 300, 400, 500, 600, 700, 800, 900`

### Neutral Warm Tones
- `--ivory` - Warm off-white
- `--cream` - Soft cream
- `--pearl` - Clean white
- `--champagne` - Light champagne
- `--porcelain` - Porcelain white

### Dark Navy Tones
Available shades: `50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950`

## ✨ Typography

### Font Families

```tsx
// Luxury serif font for headings
<h1 className="font-display">Premium Heading</h1>

// Clean sans-serif for body text
<p className="font-body">Body text content</p>

// Modern tech font for UI elements
<span className="font-tech">Tech Label</span>
```

### Font Sizes

```tsx
// Available size classes
<p className="text-xs">   {/* 12px */}
<p className="text-sm">   {/* 14px */}
<p className="text-base"> {/* 16px */}
<p className="text-lg">   {/* 18px */}
<p className="text-xl">   {/* 20px */}
<p className="text-2xl">  {/* 24px */}
<p className="text-3xl">  {/* 30px */}
<p className="text-4xl">  {/* 36px */}
<p className="text-5xl">  {/* 48px */}
<p className="text-6xl">  {/* 60px */}
<p className="text-7xl">  {/* 72px */}
<p className="text-8xl">  {/* 96px */}
<p className="text-9xl">  {/* 128px */}
```

### Letter Spacing

```tsx
<p className="tracking-luxury">Elegant wide spacing</p>
```

## 🎭 Utility Classes

### Glass Morphism

```tsx
<div className="glass-card">
  Glass card with subtle blur
</div>

<div className="glass-card glass-card-hover">
  Glass card with hover effect
</div>
```

### Text Gradients

```tsx
<h1 className="text-gradient-luxury">Luxury Gold Gradient</h1>
<h1 className="text-gradient-premium">Premium Multi-gradient</h1>
<h1 className="text-gradient-champagne">Champagne Gradient</h1>
<h1 className="text-gradient-bronze">Bronze Gradient</h1>
<h1 className="text-gradient-rosegold">Rose Gold Gradient</h1>
```

### Luxury Borders

```tsx
<div className="luxury-border">
  Static gold gradient border
</div>

<div className="luxury-border-animated">
  Animated gold gradient border
</div>
```

### Buttons

```tsx
<button className="btn-luxury">
  Luxury Gold Button
</button>

<button className="btn-luxury-outline">
  Outline Gold Button
</button>
```

### Glow Effects

```tsx
<h1 className="text-glow">Text with gold glow</h1>
<h1 className="text-glow-subtle">Subtle text glow</h1>

<div className="gold-glow">Container with glow</div>
<div className="gold-glow-strong">Strong glow effect</div>
```

### Badges

```tsx
<span className="badge-gold">Gold Badge</span>
<span className="badge-bronze">Bronze Badge</span>
<span className="badge-rosegold">Rose Gold Badge</span>
```

### Backgrounds

```tsx
<div className="bg-gold-gradient">Gold gradient background</div>
<div className="bg-bronze-gradient">Bronze gradient background</div>
<div className="bg-rosegold-gradient">Rose Gold gradient background</div>
```

## 📏 Spacing

Use the 8pt grid system for consistent spacing:

```tsx
// Token-based spacing
<div className="p-4">   {/* 16px */}
<div className="p-6">   {/* 24px */}
<div className="p-8">   {/* 32px */}
<div className="gap-4"> {/* 16px gap */}
```

## 🎪 Animations

### Duration
- `--duration-75` to `--duration-1000`

### Easing Functions
```tsx
// Luxury easing for smooth animations
style={{ transitionTimingFunction: 'var(--ease-luxury)' }}
style={{ transitionTimingFunction: 'var(--ease-luxury-in)' }}
style={{ transitionTimingFunction: 'var(--ease-luxury-out)' }}
style={{ transitionTimingFunction: 'var(--ease-luxury-bounce)' }}
style={{ transitionTimingFunction: 'var(--ease-luxury-elastic)' }}
```

## 🌟 Special Effects

### Shimmer Effect

```tsx
<div className="shimmer">
  Animated shimmer effect
</div>
```

### Gold Underline

```tsx
<span className="gold-underline">Text with underline</span>
```

### Icon Glow

```tsx
<Icon className="icon-gold" />
```

## 🔗 Links

```tsx
<a className="link-gold" href="#">
  Link with gold hover effect
</a>
```

## 📐 Dividers

```tsx
<div className="divider-gold" />          {/* Horizontal */}
<div className="divider-vertical-gold" />  {/* Vertical */}
```

## 🎯 Container

```tsx
<div className="container-luxury">
  Content with luxury container padding
</div>
```

## 💡 TypeScript Support

Import types for better development experience:

```tsx
import { metallicColors, luxuryClasses, theme } from '@/types/design-tokens';

// Use colors with type safety
const goldColor = metallicColors.gold(500);
const bronzeColor = metallicColors.bronze(600);

// Use predefined classes
const btnClass = luxuryClasses.btnLuxury;
const textClass = luxuryClasses.textGradientPremium;
```

## 🎨 Theme Configuration

```tsx
import { theme } from '@/types/design-tokens';

// Access theme configuration
const primaryColor = theme.colors.primary; // 'gold'
const defaultShadow = theme.shadows.default; // 'luxury-md'
const defaultEasing = theme.easing.default; // 'luxury'
```

## 📝 Best Practices

1. **Font Usage**
   - Use `font-display` for headings and titles
   - Use `font-body` for body text and content
   - Use `font-tech` for technical labels, badges, and UI elements

2. **Color Usage**
   - Gold for primary actions and highlights
   - Bronze for secondary elements
   - Rose Gold for accents and special features
   - Navy backgrounds for depth and luxury

3. **Spacing**
   - Stick to the 8pt grid system
   - Use spacing tokens for consistency

4. **Effects**
   - Use glass effects for cards and containers
   - Add subtle glows for emphasis
   - Keep animations smooth with luxury easing

5. **Gradients**
   - Use text gradients for headings
   - Use background gradients for buttons and highlights
   - Keep gradients subtle and elegant

## 🚀 Quick Start Examples

### Premium Card Component

```tsx
function LuxuryCard({ title, description }) {
  return (
    <div className="glass-card glass-card-hover p-6 rounded-xl">
      <h3 className="font-display text-2xl text-gradient-premium mb-4">
        {title}
      </h3>
      <p className="font-body text-muted-foreground">
        {description}
      </p>
      <button className="btn-luxury mt-6 px-6 py-2 rounded-lg">
        Learn More
      </button>
    </div>
  );
}
```

### Premium Section

```tsx
function PremiumSection({ children }) {
  return (
    <section className="container-luxury py-20">
      <div className="luxury-border p-12 rounded-2xl bg-[hsl(var(--card)/0.4)]">
        <div className="divider-gold mb-8" />
        {children}
        <div className="divider-gold mt-8" />
      </div>
    </section>
  );
}
```

### Premium Heading

```tsx
function PremiumHeading({ title, subtitle }) {
  return (
    <div className="text-center mb-12">
      <h2 className="font-display text-5xl text-gradient-premium tracking-luxury mb-4">
        {title}
      </h2>
      <p className="font-body text-lg text-muted-foreground">
        {subtitle}
      </p>
    </div>
  );
}
```

## 🎨 Design Philosophy

This design system emphasizes:
- **Luxury**: Premium metallic tones and sophisticated typography
- **Elegance**: Smooth animations and refined details
- **Depth**: Layered shadows and glass effects
- **Consistency**: Token-based approach for uniformity
- **Accessibility**: High contrast ratios for readability

---

Made with ✨ for premium luxury experiences
