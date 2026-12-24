"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { person } from "@/content/site";
import { useAgentsRunning, useReducedMotion } from "./agents-store";
import SceneBoundary from "./SceneBoundary";
import { useInView } from "./use-in-view";
import { usePageSettled } from "./use-page-settled";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const inView = useInView(section);
  const settled = usePageSettled();
  const running = useAgentsRunning();
  const reduced = useReducedMotion();

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const { style } = event.currentTarget;
    style.setProperty("--px", (event.clientX / window.innerWidth - 0.5).toFixed(3));
    style.setProperty("--py", (event.clientY / window.innerHeight - 0.5).toFixed(3));
  };

  return (
    <section ref={section} id="top" className="hero" onPointerMove={onPointerMove}>
      <div className="hero-word" data-ready={ready} aria-hidden="true">
        HARSH
      </div>
      <div className="hero-canvas">
        <SceneBoundary>
          {settled && (
            <HeroScene active={inView} running={running && !reduced} still={reduced} eventSource={section} onReady={() => setReady(true)} />
          )}
        </SceneBoundary>
      </div>

      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-portrait">
        <Image src="/site/portrait-mono.webp" alt="Harsh Dodiya, smiling, in sunglasses and an embroidered white shirt" width={1000} height={1754} sizes="(max-width: 899px) 84vw, 520px" preload fetchPriority="high" />
        <Image className="hero-portrait-colour" src="/site/portrait-colour.webp" alt="" width={1000} height={1754} sizes="(max-width: 899px) 84vw, 520px" />
      </div>

      <div className="hero-copy">
        <h1>
          Harsh Dodiya <span>{person.role}</span>
        </h1>
        <p data-build>
          I build AI agents that show their evidence and wait for a human yes, and the products people use them in.
        </p>
        <div className="hero-actions" data-build>
          <a className="button" href="#work">
            See the work
          </a>
          <a className="button button-quiet" href={person.resume} download>
            Download resume
          </a>
        </div>
      </div>

      <dl className="hero-facts">
        <div data-build>
          <dt>Now</dt>
          <dd>Senior Software Developer, IIC Labs</dd>
        </div>
        <div data-build>
          <dt>Experience</dt>
          <dd>3 years, shipped to production</dd>
        </div>
        <div data-build>
          <dt>Based in</dt>
          <dd>{person.location}</dd>
        </div>
      </dl>
    </section>
  );
}
