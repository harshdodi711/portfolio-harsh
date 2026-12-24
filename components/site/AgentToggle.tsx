"use client";

import { setAgentsRunning, useAgentsRunning } from "./agents-store";

/** Stops or restarts every automatic animation on the page (WCAG 2.2.2). */
export default function AgentToggle() {
  const running = useAgentsRunning();
  return (
    <button type="button" className="agent-toggle" onClick={() => setAgentsRunning(!running)}>
      <span className="agent-toggle-dot" data-on={running} aria-hidden="true" />
      {running ? "Stop the agents" : "Start the agents"}
    </button>
  );
}
