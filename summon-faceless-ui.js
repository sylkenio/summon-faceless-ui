#!/usr/bin/env node

const { execSync } = require("child_process");

function detectPackageManager() {
  const ua = process.env.npm_config_user_agent || "";
  if (ua.includes("yarn")) return "yarn";
  if (ua.includes("pnpm")) return "pnpm";
  return "npm";
}

const pm = detectPackageManager();

const deps = [
  `@faceless-ui/css-grid`,
  `@faceless-ui/collapsibles`,
  `@faceless-ui/jumplist`,
  `@faceless-ui/modal`,
  `@faceless-ui/mouse-info`,
  `@faceless-ui/scroll-info`,
  `@faceless-ui/slider`,
  `@faceless-ui/window-info`,
];

let cmd;
if (pm === "pnpm") {
  cmd = `pnpm add ${deps.join(" ")}`;
} else if (pm === "yarn") {
  cmd = `yarn add ${deps.join(" ")}`;
} else {
  cmd = `npm install ${deps.join(" ")}`;
}

console.log(`[summon-faceless-ui] Detected: package manager: ${pm}`);
console.log(`[summon-faceless-ui] Running: ${cmd}`);

try {
  execSync(cmd, { stdio: "inherit", cwd: process.cwd() });
  console.log(`[summon-faceless-ui] Successfully installed all Faceless UI packages!`);
} catch (error) {
  console.error(`[summon-faceless-ui] Failed to install dependencies:`, error.message);
  process.exit(1);
}
