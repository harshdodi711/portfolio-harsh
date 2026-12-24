"use client";

import { useEffect, useRef } from "react";
import { useAgentsRunning } from "./agents-store";

declare global {
  interface Window {
    __agentsReady?: boolean;
  }
}

// Named after the steps of the HireLoop pipeline further down the page.
const AGENTS = [
  { name: "Intake", color: "#FFC21A" },
  { name: "Redactor", color: "#F4F4F2" },
  { name: "Retriever", color: "#5BC8FF" },
  { name: "Scorer", color: "#7BE495" },
  { name: "Critic", color: "#FF7A66" },
  { name: "Ranker", color: "#C6A4FF" },
];

const TRAVEL_MS = 380;
const DRAW_MS = 520;
const MAX_WAIT_MS = 450;
const LINGER_MS = 700;

interface Task {
  el: HTMLElement;
  phase: "travel" | "draw";
  since: number;
}

interface Agent {
  cursor: HTMLElement;
  box: HTMLElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  task: Task | null;
  idleX: number;
  idleY: number;
  idleUntil: number;
  doneAt: number;
}

const finish = (el: HTMLElement) => {
  el.dataset.built = "";
  el.style.removeProperty("--k");
};

/**
 * Cursors that "build" the page. Any element with `data-build` stays hidden
 * until an agent draws a selection box over it as it scrolls into view.
 */
export default function AgentLayer() {
  const running = useAgentsRunning();
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.__agentsReady = true;
    const root = layer.current;
    if (!running || !root) return;

    const small = innerWidth < 720;
    const cursors = [...root.querySelectorAll<HTMLElement>("[data-cursor]")].slice(0, small ? 3 : AGENTS.length);
    const boxes = [...root.querySelectorAll<HTMLElement>("[data-box]")];
    const agents: Agent[] = cursors.map((cursor, i) => ({
      cursor,
      box: boxes[i],
      x: innerWidth * (0.2 + 0.12 * i),
      y: innerHeight + 40,
      vx: 0,
      vy: 0,
      task: null,
      idleX: 0,
      idleY: 0,
      idleUntil: 0,
      doneAt: 0,
    }));

    const queue: { el: HTMLElement; at: number }[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          queue.push({ el: target as HTMLElement, at: performance.now() });
        }
        wake();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-build]:not([data-built])").forEach((el) => observer.observe(el));

    // Never make a keyboard user wait for a hidden link.
    const onFocus = (event: FocusEvent) => {
      const el = (event.target as HTMLElement).closest<HTMLElement>("[data-build]:not([data-built])");
      if (el) finish(el);
    };
    document.addEventListener("focusin", onFocus);

    // The contact email the cursors circle, only while it is on screen.
    const gather = small ? null : document.querySelector<HTMLElement>("[data-gather]");
    let gatherVisible = false;
    const gatherObserver = new IntersectionObserver(
      ([entry]) => {
        gatherVisible = entry.isIntersecting;
        wake();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    if (gather) gatherObserver.observe(gather);

    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Hand out work. Anything already scrolled past, or waiting too long, just appears.
      for (let i = queue.length - 1; i >= 0; i--) {
        const rect = queue[i].el.getBoundingClientRect();
        if (rect.bottom < 0 || now - queue[i].at > MAX_WAIT_MS) finish(queue.splice(i, 1)[0].el);
      }
      for (const agent of agents) {
        if (agent.task || !queue.length) continue;
        const next = queue.shift();
        if (next) agent.task = { el: next.el, phase: "travel", since: now };
      }

      // Take every measurement before the first style change, so layout runs at most once a frame.
      const gathering = gather && gatherVisible ? gather.getBoundingClientRect() : null;
      const rects = agents.map(({ task }) => task?.el.getBoundingClientRect());

      // Past the hero, idle cursors leave so they never sit on text being read.
      const loiter = !small && scrollY < innerHeight * 0.5;

      agents.forEach((agent, i) => {
        const { task } = agent;
        const rect = rects[i];
        let tx: number;
        let ty: number;
        let stiffness = 26;

        if (task && rect) {
          tx = rect.left;
          ty = rect.top;
          stiffness = 190;
          if (task.phase === "travel" && now - task.since > TRAVEL_MS) {
            task.phase = "draw";
            task.since = now;
          }
          if (task.phase === "draw") {
            const t = Math.min((now - task.since) / DRAW_MS, 1);
            const k = 1 - Math.pow(1 - t, 3);
            tx = rect.left + rect.width * k;
            ty = rect.top + rect.height * Math.min(1, k * 1.4);
            stiffness = 900;
            task.el.style.setProperty("--k", k.toFixed(3));
            agent.box.style.cssText = `opacity:1;transform:translate(${rect.left}px,${rect.top}px);width:${rect.width * k}px;height:${rect.height * Math.min(1, k * 1.4)}px`;
            if (t === 1) {
              finish(task.el);
              agent.box.style.opacity = "0";
              agent.task = null;
              agent.idleUntil = 0;
              agent.doneAt = now;
            }
          }
        } else {
          if (gathering) {
            const angle = (i / agents.length) * Math.PI * 2 + now / 2600;
            agent.idleX = gathering.left + gathering.width / 2 + Math.cos(angle) * (gathering.width / 2 + 50);
            agent.idleY = gathering.top + gathering.height / 2 + Math.sin(angle) * (gathering.height / 2 + 46);
          } else if (now > agent.idleUntil) {
            // Wait near the right-hand side, clear of the reading column.
            agent.idleX = innerWidth * (0.7 + Math.random() * 0.2);
            agent.idleY = innerHeight * (0.12 + Math.random() * 0.45);
            agent.idleUntil = now + 2200 + Math.random() * 3200;
          }
          tx = agent.idleX;
          ty = agent.idleY;
        }

        const damping = 2 * Math.sqrt(stiffness);
        agent.vx += ((tx - agent.x) * stiffness - agent.vx * damping) * dt;
        agent.vy += ((ty - agent.y) * stiffness - agent.vy * damping) * dt;
        agent.x += agent.vx * dt;
        agent.y += agent.vy * dt;
        agent.cursor.style.transform = `translate(${agent.x}px,${agent.y}px)`;
        agent.cursor.style.opacity = task || gathering || now - agent.doneAt < LINGER_MS ? "1" : loiter ? "0.75" : "0";
      });

      // Sleep once every cursor has faded out; new work or scrolling wakes the loop.
      const busy = queue.length > 0 || agents.some(({ task, doneAt }) => task || now - doneAt < LINGER_MS);
      if (busy || gathering || loiter) frame = requestAnimationFrame(tick);
    };

    function wake() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    window.addEventListener("scroll", wake, { passive: true });
    wake();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      gatherObserver.disconnect();
      window.removeEventListener("scroll", wake);
      document.removeEventListener("focusin", onFocus);
      agents.forEach((agent) => {
        if (agent.task) finish(agent.task.el);
        agent.cursor.style.opacity = "0";
        agent.box.style.opacity = "0";
      });
      queue.forEach(({ el }) => finish(el));
    };
  }, [running]);

  return (
    <div ref={layer} className="agent-layer" aria-hidden="true">
      {AGENTS.map(({ name, color }) => (
        <div key={name} style={{ "--agent": color } as React.CSSProperties}>
          <div data-box className="agent-box" />
          <div data-cursor className="agent-cursor">
            <svg width="16" height="18" viewBox="0 0 16 18">
              <path d="M1 1l13.5 7-6 1.7L5.4 16z" fill="var(--agent)" stroke="#0b0b0c" strokeWidth="1.2" />
            </svg>
            <span>{name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
