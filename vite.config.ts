import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

const pkg = JSON.parse(readFileSync("./package.json", "utf-8"));

const git = (cmd: string) => {
  try {
    return execSync(cmd).toString().trim();
  } catch {
    return "unknown"; // not a git repo, or git unavailable on the host
  }
};

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(),],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __LAST_UPDATED__: JSON.stringify(git("git log -1 --format=%cI")),
    __COMMIT__: JSON.stringify(git("git rev-parse --short HEAD")),
  },
})