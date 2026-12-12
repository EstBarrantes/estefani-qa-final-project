import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
config({ path: resolve(projectRoot, ".env"), quiet: true });

const suites = {
  testyard: {
    folder: "TestYard API",
    environment: "TestYard.postman_environment.json",
    report: "testyard-results.xml",
  },
  toolshop: {
    folder: "Toolshop API",
    environment: "Toolshop.postman_environment.json",
    report: "toolshop-results.xml",
  },
};

const selection = process.argv[2] ?? "all";
if (selection !== "all" && !(selection in suites)) {
  console.error("Uso: node scripts/run-newman.mjs [all|testyard|toolshop]");
  process.exit(1);
}

const reportDir = resolve(projectRoot, "reports", "newman");
mkdirSync(reportDir, { recursive: true });

let failed = false;
for (const name of selection === "all" ? Object.keys(suites) : [selection]) {
  const suite = suites[name];
  if (name === "testyard" && !process.env.TESTYARD_SANDBOX_ID) {
    console.error("TestYard: define TESTYARD_SANDBOX_ID en .env o en el entorno.");
    failed = true;
    continue;
  }

  const args = [
    resolve(projectRoot, "node_modules", "newman", "bin", "newman.js"),
    "run",
    resolve(projectRoot, "newman", "api-tests.postman_collection.json"),
    "--folder",
    suite.folder,
    "-e",
    resolve(projectRoot, "newman", suite.environment),
  ];

  if (name === "testyard") {
    args.push("--env-var", `sandbox_id=${process.env.TESTYARD_SANDBOX_ID}`);
  }

  args.push(
    "--reporters",
    "cli,junit",
    "--reporter-junit-export",
    resolve(reportDir, suite.report),
  );

  console.log(`Ejecutando Newman: ${suite.folder}`);
  const result = spawnSync(process.execPath, args, {
    cwd: projectRoot,
    stdio: "inherit",
  });
  if (result.error) console.error(result.error.message);
  if (result.error || result.status !== 0) failed = true;
}

if (failed) process.exitCode = 1;
