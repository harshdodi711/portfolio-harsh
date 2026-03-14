import Image from "next/image";

interface LaptopMockupProps {
  imageSrc: string;
  alt: string;
}

export function LaptopMockup({ imageSrc, alt }: LaptopMockupProps) {
  return (
    <div className="relative w-full aspect-video bg-gradient-to-br from-primary/30 via-purple-500/20 to-primary/30 overflow-hidden rounded-t-lg">
      {/* Screen Content */}
      <div className="absolute inset-2 bg-background/95 rounded-t overflow-hidden">
        <img
          src={imageSrc}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Laptop Base */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[85%] h-3 bg-gradient-to-b from-border/50 to-border rounded-b-lg shadow-lg"></div>
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[20%] h-1 bg-border/30 rounded-b-lg"></div>

      {/* Screen Bezel */}
      <div className="absolute inset-0 border-8 border-border/30 rounded-t-lg pointer-events-none"></div>

      {/* Camera */}
      <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-border/40 rounded-full"></div>
    </div>
  );
}
