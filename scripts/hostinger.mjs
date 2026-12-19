import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));

function run(command, args, env = process.env) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: root,
      env,
      stdio: "inherit",
      shell: process.platform === "win32" && command === "npm",
    });
    child.on("error", reject);
    child.on("exit", (code) => resolve(code ?? 1));
  });
}

const action = process.argv[2] || "start";
if (action === "build") {
  process.exitCode = await run("npm", ["run", "build"], {
    ...process.env,
    HOSTINGER_BUILD: "1",
  });
} else if (action === "start") {
  if (!process.env.DATABASE_URL?.trim()) {
    console.error("DATABASE_URL is required for production. Set it in the hosting environment.");
    process.exitCode = 1;
  } else {
    // Also migrate at startup if the host supplies secrets only to the runtime.
    const code = await run(process.execPath, ["scripts/migrate.mjs"]);
    if (code !== 0) {
      process.exitCode = code;
    } else {
      process.env.HOST = process.env.HOST || "0.0.0.0";
      process.env.PORT = process.env.PORT || "3000";
      await import("../.output/server/index.mjs");
    }
  }
} else {
  console.error("Usage: node scripts/hostinger.mjs build|start");
  process.exitCode = 2;
}
