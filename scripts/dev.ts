import { type FSWatcher, watch } from "node:fs";
import { resolve } from "node:path";
import { type BuildContext, context } from "esbuild";
import {
  buildStyles,
  compileJava,
  copyHtml,
  copyRuntime,
  projectRoot,
  runBuild,
  runChecks,
} from "./build.ts";

await runBuild({ cleanJava: false });
const ctx: BuildContext = await context({
  absWorkingDir: projectRoot,
  entryPoints: [resolve(projectRoot, "src/main/web/bootstrap.ts")],
  bundle: true,
  format: "esm",
  target: "es2022",
  outfile: resolve(projectRoot, "dist/app.js"),
});
await ctx.rebuild();
const { port } = await ctx.serve({
  servedir: resolve(projectRoot, "dist"),
  host: "127.0.0.1",
  port: 8080,
});
console.log(`Server running: http://localhost:${port}\nRefresh after a successful rebuild.`);

let javaPending: boolean = false;
let javaDirty: boolean = false;
let webPending: boolean = false;
let running: boolean = false;
let timer: ReturnType<typeof setTimeout> | undefined;
async function rebuild(): Promise<void> {
  if (running) return;
  running = true;
  try {
    while (javaPending || webPending) {
      const javaChanged = javaPending || javaDirty;
      javaPending = false;
      webPending = false;
      try {
        runChecks();
        if (javaChanged) {
          await compileJava();
          await copyRuntime();
          javaDirty = false;
        }
        await buildStyles();
        await copyHtml();
        await ctx.rebuild();
        console.log("Rebuilt successfully. Refresh your browser.");
      } catch (error) {
        if (javaChanged) javaDirty = true;
        console.error("Rebuild failed; fix the error and save again.", error);
      }
    }
  } finally {
    running = false;
  }
}
function schedule(javaChanged: boolean): void {
  javaPending ||= javaChanged;
  webPending = true;
  clearTimeout(timer);
  timer = setTimeout(rebuild, 150);
}
const watchers: FSWatcher[] = [
  watch(resolve(projectRoot, "src/main/web"), { recursive: true }, (): void => schedule(false)),
  watch(resolve(projectRoot, "public"), { recursive: true }, (): void => schedule(false)),
  watch(
    resolve(projectRoot, "src/main/java"),
    { recursive: true },
    (_: string, file: string | Buffer | null): void => {
      if (typeof file === "string" && file.endsWith(".java")) schedule(true);
    },
  ),
];
async function stop(): Promise<void> {
  clearTimeout(timer);
  for (const watcher of watchers) {
    watcher.close();
  }
  await ctx.dispose();
  process.exit(0);
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
