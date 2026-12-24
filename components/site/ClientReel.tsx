"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { clientSites } from "@/content/site";

const SWIPE_PX = 45;

/** Client websites on a 3D reel. Swipe, use the buttons, or click a side screen. */
export default function ClientReel() {
  const [current, setCurrent] = useState(0);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const count = clientSites.length;
  const go = (step: number) => setCurrent((index) => (index + step + count) % count);

  const onPointerDown = (event: PointerEvent) => {
    startX.current = event.clientX;
    swiped.current = false;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (startX.current === null) return;
    const moved = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(moved) < SWIPE_PX) return;
    swiped.current = true;
    go(moved < 0 ? 1 : -1);
  };

  const site = clientSites[current];

  return (
    <div className="reel" role="group" aria-roledescription="carousel" aria-label="Client websites">
      <div className="reel-stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (startX.current = null)}>
        {clientSites.map(({ name, image, href }, i) => {
          let offset = i - current;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const active = offset === 0;
          return (
            <a
              key={name}
              className="reel-screen"
              href={href}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              data-active={active}
              data-far={Math.abs(offset) > 2}
              tabIndex={active ? 0 : -1}
              aria-hidden={!active}
              style={{ "--o": offset, "--d": Math.abs(offset) } as CSSProperties}
              onClick={(event) => {
                if (active && !swiped.current) return;
                event.preventDefault();
                if (!swiped.current) setCurrent(i);
              }}
            >
              <Image src={image} alt={`${name} homepage`} width={1200} height={630} sizes="(max-width: 720px) 86vw, 760px" draggable={false} />
            </a>
          );
        })}
      </div>
      <div className="reel-bar">
        <button type="button" onClick={() => go(-1)} aria-label="Previous website">
          ←
        </button>
        <p aria-live="polite">
          <strong>{site.name}</strong>
          {site.what}
        </p>
        <button type="button" onClick={() => go(1)} aria-label="Next website">
          →
        </button>
      </div>
    </div>
  );
}
