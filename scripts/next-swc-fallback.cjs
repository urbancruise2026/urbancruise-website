const path = require("node:path");
const { spawn } = require("node:child_process");

const command = process.argv[2];

if (!["dev", "build"].includes(command)) {
  console.error("Usage: node scripts/next-swc-fallback.cjs <dev|build>");
  process.exit(1);
}

const rootDir = path.resolve(__dirname, "..");
const nextBin = path.join(rootDir, "node_modules", "next", "dist", "bin", "next");
const wasmDir = path.join(
  rootDir,
  "node_modules",
  "@next",
  "swc-wasm-nodejs"
);

const child = spawn(
  process.execPath,
  [nextBin, command, "--webpack"],
  {
    cwd: rootDir,
    env: {
      ...process.env,
      NEXT_TEST_WASM_DIR: wasmDir,
    },
    stdio: "inherit",
  }
);

child.on("error", (error) => {
  console.error(error);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
