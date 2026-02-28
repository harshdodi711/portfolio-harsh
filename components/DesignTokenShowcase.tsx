/**
 * Design Token Showcase Component
 * Visual demonstration of the premium luxury design system
 */

import React from 'react';

export default function DesignTokenShowcase() {
  return (
    <div className="min-h-screen bg-[hsl(var(--navy-900))] text-[hsl(var(--foreground))] py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-16">

        {/* Header */}
        <div className="text-center">
          <h1 className="font-display text-6xl text-gradient-premium tracking-luxury mb-4">
            Premium Luxury Design System
          </h1>
          <p className="font-body text-xl text-[hsl(var(--muted-foreground))]">
            A comprehensive design token library with metallic tones and elegant typography
          </p>
        </div>

        {/* Typography Section */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Typography</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Display Font */}
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-tech text-sm text-[hsl(var(--gold-500))] mb-4 uppercase tracking-widest">
                Display Font (Serif)
              </h3>
              <p className="font-display text-2xl mb-2">Playfair Display</p>
              <p className="font-display text-4xl">Premium Luxury</p>
            </div>

            {/* Body Font */}
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-tech text-sm text-[hsl(var(--gold-500))] mb-4 uppercase tracking-widest">
                Body Font
              </h3>
              <p className="font-body text-2xl mb-2">Inter</p>
              <p className="font-body text-xl text-[hsl(var(--muted-foreground))]">
                Clean and readable
              </p>
            </div>

            {/* Tech Font */}
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-tech text-sm text-[hsl(var(--gold-500))] mb-4 uppercase tracking-widest">
                Tech Font
              </h3>
              <p className="font-tech text-2xl mb-2">Space Grotesk</p>
              <p className="font-tech text-lg">Modern UI Elements</p>
            </div>
          </div>
        </section>

        {/* Text Gradients */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Text Gradients</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-gradient-luxury font-display text-3xl">Luxury Gold</h3>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-gradient-premium font-display text-3xl">Premium Multi</h3>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-gradient-champagne font-display text-3xl">Champagne</h3>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-gradient-bronze font-display text-3xl">Bronze</h3>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-gradient-rosegold font-display text-3xl">Rose Gold</h3>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-glow font-display text-3xl text-[hsl(var(--gold-500))]">
                Glow Effect
              </h3>
            </div>
          </div>
        </section>

        {/* Metallic Colors */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Metallic Palette</h2>
          <div className="space-y-6">
            {/* Gold */}
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-tech text-sm text-[hsl(var(--gold-500))] mb-4 uppercase tracking-widest">
                Gold Tones
              </h3>
              <div className="flex flex-wrap gap-3">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((shade) => (
                  <div key={shade} className="text-center">
                    <div
                      className="w-16 h-16 rounded-lg shadow-lg"
                      style={{ backgroundColor: `hsl(var(--gold-${shade}))` }}
                    />
                    <p className="font-tech text-xs mt-2 text-[hsl(var(--muted-foreground))]">
                      {shade}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bronze */}
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-tech text-sm text-[hsl(var(--bronze-500))] mb-4 uppercase tracking-widest">
                Bronze Tones
              </h3>
              <div className="flex flex-wrap gap-3">
                {[400, 500, 600, 700, 800].map((shade) => (
                  <div key={shade} className="text-center">
                    <div
                      className="w-16 h-16 rounded-lg shadow-lg"
                      style={{ backgroundColor: `hsl(var(--bronze-${shade}))` }}
                    />
                    <p className="font-tech text-xs mt-2 text-[hsl(var(--muted-foreground))]">
                      {shade}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Rose Gold */}
            <div className="glass-card p-6 rounded-xl">
              <h3 className="font-tech text-sm text-[hsl(var(--rosegold-500))] mb-4 uppercase tracking-widest">
                Rose Gold Tones
              </h3>
              <div className="flex flex-wrap gap-3">
                {[400, 500, 600, 700].map((shade) => (
                  <div key={shade} className="text-center">
                    <div
                      className="w-16 h-16 rounded-lg shadow-lg"
                      style={{ backgroundColor: `hsl(var(--rosegold-${shade}))` }}
                    />
                    <p className="font-tech text-xs mt-2 text-[hsl(var(--muted-foreground))]">
                      {shade}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Buttons</h2>
          <div className="flex flex-wrap gap-4">
            <button className="btn-luxury px-8 py-3 rounded-lg font-semibold">
              Luxury Gold
            </button>
            <button className="btn-luxury-outline px-8 py-3 rounded-lg font-semibold">
              Outline Gold
            </button>
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Badges</h2>
          <div className="flex flex-wrap gap-4">
            <span className="badge-gold px-4 py-2 rounded-full text-sm font-semibold">
              Gold Badge
            </span>
            <span className="badge-bronze px-4 py-2 rounded-full text-sm font-semibold">
              Bronze Badge
            </span>
            <span className="badge-rosegold px-4 py-2 rounded-full text-sm font-semibold">
              Rose Gold Badge
            </span>
          </div>
        </section>

        {/* Glass Cards */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Glass Effects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-8 rounded-xl">
              <h3 className="font-display text-2xl mb-4">Glass Card</h3>
              <p className="font-body text-[hsl(var(--muted-foreground))]">
                Subtle glass effect with backdrop blur and elegant border
              </p>
            </div>
            <div className="glass-card glass-card-hover p-8 rounded-xl">
              <h3 className="font-display text-2xl mb-4">Hover Card</h3>
              <p className="font-body text-[hsl(var(--muted-foreground))]">
                Hover over to see the lift effect with gold glow
              </p>
            </div>
          </div>
        </section>

        {/* Borders */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Luxury Borders</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="luxury-border p-8 rounded-xl bg-[hsl(var(--card)/0.4)]">
              <h3 className="font-display text-2xl mb-4">Static Border</h3>
              <p className="font-body text-[hsl(var(--muted-foreground))]">
                Elegant gold gradient border
              </p>
            </div>
            <div className="luxury-border-animated p-8 rounded-xl bg-[hsl(var(--card)/0.4)]">
              <h3 className="font-display text-2xl mb-4">Animated Border</h3>
              <p className="font-body text-[hsl(var(--muted-foreground))]">
                Animated gold gradient border flow effect
              </p>
            </div>
          </div>
        </section>

        {/* Glow Effects */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Glow Effects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="gold-glow p-8 rounded-xl bg-[hsl(var(--card))] text-center">
              <h3 className="font-display text-xl text-[hsl(var(--gold-500))]">Gold Glow</h3>
            </div>
            <div className="gold-glow-strong p-8 rounded-xl bg-[hsl(var(--card))] text-center">
              <h3 className="font-display text-xl text-[hsl(var(--gold-500))]">Strong Glow</h3>
            </div>
            <div className="shimmer p-8 rounded-xl bg-[hsl(var(--card))] text-center">
              <h3 className="font-display text-xl text-[hsl(var(--gold-500))]">Shimmer</h3>
            </div>
          </div>
        </section>

        {/* Letter Spacing */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Typography Details</h2>
          <div className="glass-card p-8 rounded-xl space-y-4">
            <p className="font-display text-2xl tracking-luxury text-[hsl(var(--gold-500))]">
              LUXURY LETTER SPACING
            </p>
            <p className="font-body text-lg text-[hsl(var(--muted-foreground))]">
              Elegant wide letter spacing for premium feel
            </p>
            <div className="gold-underline inline-block">
              <span className="font-display text-xl">Gold Underline Effect</span>
            </div>
          </div>
        </section>

        {/* Links */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Interactive Links</h2>
          <div className="glass-card p-8 rounded-xl space-y-4">
            <a href="#" className="link-gold font-display text-xl block">
              Hover for gold effect →
            </a>
            <a href="#" className="link-gold font-display text-xl block">
              Another luxury link →
            </a>
          </div>
        </section>

        {/* Dividers */}
        <section>
          <h2 className="font-display text-3xl text-gradient-luxury mb-6">Dividers</h2>
          <div className="glass-card p-8 rounded-xl">
            <div className="divider-gold mb-8" />
            <p className="font-body text-center text-[hsl(var(--muted-foreground))]">
              Gold gradient divider
            </p>
            <div className="divider-gold mt-8" />
          </div>
        </section>

      </div>
    </div>
  );
}
