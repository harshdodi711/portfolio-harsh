"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { hireloop } from "@/content/site";
import SceneBoundary from "./SceneBoundary";
import { useInView } from "./use-in-view";

const PipelineScene = dynamic(() => import("./PipelineScene"), { ssr: false });

/** Scroll-driven walk through the HireLoop pipeline. */
export default function Pipeline() {
  const track = useRef<HTMLDivElement>(null);
  const near = useInView(track, "600px");
  const inView = useInView(track);
  const [stage, setStage] = useState(0);
  const last = hireloop.stages.length - 1;

  useEffect(() => {
    if (!inView) return;
    const update = () => {
      const rect = track.current?.getBoundingClientRect();
      if (!rect) return;
      const progress = -rect.top / Math.max(rect.height - window.innerHeight, 1);
      setStage(Math.round(Math.min(Math.max(progress, 0), 1) * last));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [inView, last]);

  return (
    <div ref={track} className="pipeline">
      <div className="pipeline-stage">
        <div className="pipeline-canvas">
          <SceneBoundary>{near && <PipelineScene track={track} active={inView} />}</SceneBoundary>
        </div>
        <ol className="pipeline-steps">
          {hireloop.stages.map(({ name, detail, spec }, i) => (
            <li key={name} data-state={i === stage ? "now" : i < stage ? "done" : "next"}>
              <h4>{name}</h4>
              <p>
                {detail} <span>{spec}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
