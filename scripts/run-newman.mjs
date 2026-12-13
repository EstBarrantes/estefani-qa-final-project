import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";
import newman from "newman";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
config({ path: resolve(projectRoot, ".env"), quiet: true });

const suites = {
  testyard: {
    folder: "TestYard API",
    environment: "TestYard.postman_environment.json",
    report: "testyard-results.xml",
    environmentVariables: { sandbox_id: "TESTYARD_SANDBOX_ID" },
  },
  toolshop: {
    folder: "Toolshop API",
    environment: "Toolshop.postman_environment.json",
    report: "toolshop-results.xml",
    environmentVariables: {
      TOOLSHOP_EMAIL: "TOOLSHOP_EMAIL",
      TOOLSHOP_PASSWORD: "TOOLSHOP_PASSWORD",
    },
  },
};

const selection = process.argv[2] ?? "all";
if (selection !== "all" && !Object.hasOwn(suites, selection)) {
  console.error("Uso: node scripts/run-newman.mjs [all|testyard|toolshop]");
  process.exit(1);
}

const reportDir = resolve(projectRoot, "reports", "newman");
mkdirSync(reportDir, { recursive: true });

let failed = false;
for (const name of selection === "all" ? Object.keys(suites) : [selection]) {
  const suite = suites[name];
  const variableEntries = Object.entries(suite.environmentVariables);
  const missingVariables = Object.values(suite.environmentVariables).filter(
    (variable) => !process.env[variable],
  );
  if (missingVariables.length) {
    console.error(
      `${suite.folder}: define ${missingVariables.join(", ")} en .env o en el entorno.`,
    );
    failed = true;
    continue;
  }

  const options = {
    collection: resolve(projectRoot, "newman", "api-tests.postman_collection.json"),
    environment: resolve(projectRoot, "newman", suite.environment),
    folder: suite.folder,
    workingDir: projectRoot,
    envVar: variableEntries.map(([key, variable]) => ({
      key,
      value: process.env[variable],
    })),
    reporters: ["cli", "junit"],
    reporter: { junit: { export: resolve(reportDir, suite.report) } },
  };

  console.log(`Ejecutando Newman: ${suite.folder}`);
  const passed = await new Promise((resolveRun) => {
    newman.run(options, (error, summary) => {
      const runError = error || summary.run.error;
      if (runError) console.error(runError.message);
      resolveRun(!runError && summary.run.failures.length === 0);
    });
  });
  if (!passed) failed = true;
}

if (failed) process.exitCode = 1;
