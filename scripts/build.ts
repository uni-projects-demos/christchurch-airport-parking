import { spawn, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { copyFile, cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import * as sass from "sass";

const root = dirname(fileURLToPath(import.meta.url));
export const projectRoot = resolve(root, "..");
process.chdir(root);

function runMaven(args: string[]): Promise<void> {
  return new Promise<void>((resolvePromise, reject) => {
    const windows: boolean = process.platform === "win32";
    const child = spawn(
      windows ? "cmd.exe" : "mvn",
      windows ? ["/d", "/s", "/c", `mvn.cmd ${args.join(" ")}`] : args,
      { cwd: projectRoot, stdio: "inherit" },
    );
    child.on("error", (error: Error): void =>
      reject(
        new Error(
          `Cannot start Maven. Install it and add its bin directory to PATH. ${error.message}`,
        ),
      ),
    );
    child.on("exit", (code: number | null): void =>
      code === 0
        ? resolvePromise()
        : reject(new Error(`Maven failed (${code}); check the output above.`)),
    );
  });
}

export function checkDom(): void {
  const read = (path: string): string =>
    readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");
  const html = read("../src/main/web/index.html");
  const java = read("../src/main/java/airport/web/AirportParkingWebApp.java");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const unique = new Set(ids);
  const problems: string[] = [];
  if (unique.size !== ids.length) problems.push("Duplicate HTML IDs");
  const references = [
    ...html.matchAll(/\b(?:for|aria-controls|aria-labelledby|aria-describedby)="([^"]+)"/g),
  ].flatMap((match) => (match[1] ?? "").split(/\s+/));
  const methods =
    "onClick|onEnter|onInput|onChange|onDataClick|text|setVisible|setActiveButton|setValue|value|setButtonText|setClassName|setHtml|setDisabled|setMessageBox";
  references.push(
    ...[...java.matchAll(new RegExp(`(?:${methods})\\("([^"]+)"`, "g"))].map(
      (match) => match[1] ?? "",
    ),
  );
  for (const id of new Set(references))
    if (!unique.has(id)) problems.push(`Missing HTML element: ${id}`);
  if (problems.length) {
    throw new Error(problems.join("\n"));
  }
  console.log("HTML IDs, label/ARIA references and Java control bindings agree.");
}

export function runChecks(): void {
  checkDom();
  const result = spawnSync(process.execPath, ["../node_modules/typescript/bin/tsc", "--noEmit"], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error("TypeScript validation failed.");
}

export async function compileJava(clean: boolean = false): Promise<void> {
  await rm("../target/javascript", { recursive: true, force: true });
  await runMaven(clean ? ["-B", "clean", "process-classes"] : ["-B", "process-classes"]);
  await requireRuntime();
}

async function requireRuntime(): Promise<void> {
  const path = "../target/javascript/airport-parking.js";
  if (!(await stat(path)).size) throw new Error(`TeaVM generated an empty ${path}`);
}

export async function copyRuntime(): Promise<void> {
  await requireRuntime();
  await copyFile("../target/javascript/airport-parking.js", "../dist/airport-parking.js");
}

export async function copyHtml(): Promise<void> {
  await copyFile("../src/main/web/index.html", "../dist/index.html");
  await copyFile("../src/main/web/site.webmanifest", "../dist/site.webmanifest");

  await cp("../public", "../dist/public", {
    recursive: true,
  });
}

export async function buildStyles(): Promise<void> {
  const input = resolve(projectRoot, "src/main/web/style.scss");
  const compiled = sass.compile(input, { style: "expanded" });

  await build({
    stdin: {
      contents: `@import "@awesome.me/webawesome/dist/styles/themes/default.css";\n${compiled.css}`,
      loader: "css",
      resolveDir: projectRoot,
    },
    bundle: true,
    minify: true,
    outfile: resolve(projectRoot, "dist/style.css"),
  });
}

export async function runBuild({ cleanJava = true }: { cleanJava?: boolean } = {}): Promise<void> {
  runChecks();

  console.log("==> Compiling Java / TeaVM...");
  await compileJava(cleanJava);

  await rm("../dist", { recursive: true, force: true });
  await mkdir("../dist", { recursive: true });

  await buildStyles();

  await build({
    absWorkingDir: projectRoot,
    entryPoints: [resolve(projectRoot, "src/main/web/bootstrap.ts")],
    bundle: true,
    format: "esm",
    target: "es2022",
    minify: true,
    legalComments: "inline",
    outfile: resolve(projectRoot, "dist/app.js"),
  });
  await copyHtml();
  await copyRuntime();

  const notices: string[] = [];
  async function licenses(dir: string): Promise<void> {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) await licenses(path);
      else if (/^(license|copying|thirdpartynotice)([.-]|$)/i.test(entry.name)) {
        notices.push(`${path}\n${await readFile(path, "utf8")}`);
      }
    }
  }
  await licenses("../node_modules");
  await writeFile("../dist/THIRD_PARTY_LICENSES.txt", notices.join("\n\n---\n\n"));

  console.log("==> Built dist/ successfully.");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const command = process.argv[2];
  const task =
    command === "--check"
      ? async (): Promise<void> => runChecks()
      : command === "--clean"
        ? async () => {
            await rm("../dist", { recursive: true, force: true });
            await runMaven(["clean"]);
          }
        : runBuild;
  task().catch((error: unknown): void => {
    console.error(error);
    process.exit(1);
  });
}
