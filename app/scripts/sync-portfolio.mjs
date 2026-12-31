import assert from "node:assert/strict";
import { writeFile, rename, rm } from "node:fs/promises";
import { randomUUID } from "node:crypto";

const repository = "Nisha318/technology-engineering-portfolio";
const api = `https://api.github.com/repos/${repository}`;

const output = new URL(
  "../src/config/portfolio.generated.json",
  import.meta.url
);

const temporary = new URL(
  `../src/config/portfolio.${randomUUID()}.tmp`,
  import.meta.url
);

const disciplines = [
  "cloud-engineering/aws",
  "cloud-engineering/azure",
  "cloud-security",
  "identity-and-access-management",
  "endpoint-management-and-security",
  "incident-response",
  "devsecops",
  "kubernetes-and-containers",
  "compliance-engineering",
  "ai-security",
];

async function getJson(url) {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${url}`);
  }

  return response.json();
}

function validText(value, maximum = 500) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= maximum
  );
}

async function synchronize() {
  // Resolve main to an immutable source revision.
  const ref = await getJson(`${api}/git/ref/heads/main`);
  const revision = ref.object?.sha;

  assert.match(revision, /^[a-f0-9]{40}$/);

  console.log(`Portfolio revision: ${revision}`);

  const catalog = await getJson(
    `https://raw.githubusercontent.com/${repository}/${revision}/portfolio-projects.json`
  );

  assert.equal(catalog.schemaVersion, 1);
  assert.ok(Array.isArray(catalog.projects));

  // Verify project references at the same source revision.
  const tree = await getJson(
    `${api}/git/trees/${revision}?recursive=1`
  );

  assert.equal(tree.truncated, false);

  const files = new Set(
    tree.tree.filter((item) => item.type === "blob")
      .map((item) => item.path)
  );

  const ids = new Set();
  const paths = new Set();

  for (const project of catalog.projects) {
    assert.match(project.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);

    assert.ok(!ids.has(project.id), "Duplicate project ID");
    assert.ok(!paths.has(project.path), "Duplicate project path");

    assert.ok(validText(project.title, 150));
    assert.ok(validText(project.discipline, 100));
    assert.ok(validText(project.description));
    assert.ok(validText(project.environment, 150));

    assert.ok(["Complete", "In progress"].includes(project.status));

    assert.ok(Array.isArray(project.technologies));
    assert.ok(project.technologies.length > 0);
    assert.ok(project.technologies.every((t) => validText(t, 80)));

    assert.match(
      project.path,
      /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)+$/
    );

    assert.ok(
      disciplines.some((prefix) =>
        project.path.startsWith(`${prefix}/`)
      ),
      "Unapproved project directory"
    );

    assert.match(project.publishedDate, /^\d{4}-\d{2}-\d{2}$/);

    assert.ok(
      files.has(`${project.path}/README.md`),
      `Project README not found: ${project.path}`
    );

    ids.add(project.id);
    paths.add(project.path);

    console.log(`PASS: ${project.title}`);
  }

  const generated = {
    schemaVersion: catalog.schemaVersion,
    sourceRevision: revision,
    projects: catalog.projects,
  };

  // Replace the generated file only after validation succeeds.
  try {
    await writeFile(
      temporary,
      `${JSON.stringify(generated, null, 2)}\n`,
      { flag: "wx" }
    );

    await rename(temporary, output);
  } finally {
    await rm(temporary, { force: true });
  }

  console.log(`PASS: Generated ${catalog.projects.length} project(s)`);
}

synchronize().catch((error) => {
  console.error(`Portfolio synchronization failed: ${error.message}`);
  process.exitCode = 1;
});
