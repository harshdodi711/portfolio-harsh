/**
 * Geometric Abstract Background with Gold Lines
 * Adds premium luxury feel with animated geometric patterns
 * Responsive design for all devices
 */

"use client";

export function GeometricBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(45 60% 52%) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(45 60% 52%) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Diagonal Line 1 - Top Left (hidden on mobile) */}
      <div className="hidden md:block absolute top-0 left-0 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"
        style={{ transform: 'translateY(-100px) rotate(45deg)' }}
      />

      {/* Diagonal Line 2 - Bottom Right (hidden on mobile) */}
      <div className="hidden md:block absolute bottom-0 right-0 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"
        style={{ transform: 'translateY(100px) rotate(-45deg)' }}
      />

      {/* Geometric Triangle - Top Right (responsive) */}
      <svg
        className="absolute top-10 right-10 md:top-20 md:right-20 w-32 h-32 md:w-64 md:h-64 opacity-5 animate-[float_20s_ease-in-out_infinite"
        viewBox="0 0 200 200"
      >
        <polygon
          points="100,20 180,180 20,180"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="1"
        />
        <polygon
          points="100,40 160,160 40,160"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="0.5"
        />
      </svg>

      {/* Geometric Square - Bottom Left (hidden on small mobile) */}
      <svg
        className="hidden sm:block absolute bottom-20 md:bottom-32 left-8 md:left-16 w-32 h-32 md:w-48 md:h-48 opacity-5 animate-[float_25s_ease-in-out_infinite"
        style={{ animationDelay: '-5s' }}
        viewBox="0 0 200 200"
      >
        <rect
          x="20"
          y="20"
          width="160"
          height="160"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="1"
          transform="rotate(45 100 100)"
        />
        <rect
          x="40"
          y="40"
          width="120"
          height="120"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="0.5"
          transform="rotate(45 100 100)"
        />
      </svg>

      {/* Concentric Circles - Center Right (responsive) */}
      <svg
        className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 md:translate-x-1/3 w-48 h-48 md:w-96 md:h-96 opacity-5 animate-[slow-rotate_30s_linear_infinite]"
        viewBox="0 0 400 400"
      >
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="1"
        />
        <circle
          cx="200"
          cy="200"
          r="140"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="0.5"
        />
        <circle
          cx="200"
          cy="200"
          r="100"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="0.5"
        />
        <circle
          cx="200"
          cy="200"
          r="60"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="0.3"
        />
      </svg>

      {/* Hexagon Pattern - Top Center (responsive) */}
      <svg
        className="absolute top-20 md:top-40 left-1/2 -translate-x-1/2 w-40 h-40 md:w-72 md:h-72 opacity-5 animate-[float_18s_ease-in-out_infinite"
        style={{ animationDelay: '-10s' }}
        viewBox="0 0 200 200"
      >
        <polygon
          points="100,10 185,55 185,145 100,190 15,145 15,55"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="1"
        />
        <polygon
          points="100,30 165,65 165,135 100,170 35,135 35,65"
          fill="none"
          stroke="hsl(45 60% 52%)"
          strokeWidth="0.5"
        />
      </svg>

      {/* Cross Lines - Random positions (hidden on mobile) */}
      <div className="hidden sm:block absolute top-[15%] left-[10%] w-32 h-[1px] bg-gold-500/10 rotate-12" />
      <div className="hidden sm:block absolute top-[25%] right-[15%] w-40 h-[1px] bg-gold-500/10 -rotate-6" />
      <div className="hidden md:block absolute bottom-[30%] left-[20%] w-36 h-[1px] bg-gold-500/10 rotate-45" />
      <div className="hidden md:block absolute bottom-[20%] right-[25%] w-28 h-[1px] bg-gold-500/10 -rotate-30" />

      {/* Animated Gradient Orbs (responsive) */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 md:w-96 md:h-96 bg-gold-500/5 rounded-full blur-3xl animate-[pulse-glow_8s_ease-in-out_infinite]" />
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-[500px] md:h-[500px] bg-gold-600/5 rounded-full blur-3xl animate-[pulse-glow_10s_ease-in-out_infinite]"
        style={{ animationDelay: '-4s' }}
      />
    </div>
  );
}
