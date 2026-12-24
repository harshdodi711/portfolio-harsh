export const AGENTS_KEY = "agents";
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** Runs in <head>. If the app script never loads, the hidden content is released after 4s. */
export const agentsBootScript = `(function(){var d=document.documentElement,s;try{s=localStorage.getItem("${AGENTS_KEY}")}catch(e){}
var on=s?s==="on":!matchMedia("${REDUCED_MOTION}").matches;d.dataset.agents=on?"on":"off";
setTimeout(function(){if(!window.__agentsReady)d.dataset.agents="off"},4000)})()`;
