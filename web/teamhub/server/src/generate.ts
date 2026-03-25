import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getLeadName, projects } from "../../data/data.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function renderProjectCards() {
  return projects
    .map(
      (project) => `
      <article class="card">
        <h2>${project.name}</h2>
        <p><strong>Status:</strong> ${project.status}</p>
        <p><strong>Lead:</strong> ${getLeadName(project.leadId)}</p>
        <p><strong>Tech:</strong> ${project.techStack.join(", ")}</p>
      </article>
    `,
    )
    .join("");
}

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Projects Static</title>
    <style>
      body { font-family: system-ui, sans-serif; max-width: 900px; margin: 0 auto; padding: 2rem; }
      .grid { display: grid; gap: 1rem; }
      .card { border: 1px solid #d4d4d8; border-radius: 12px; padding: 1rem; }
    </style>
  </head>
  <body>
    <h1>Projects - SSG</h1>
    <div class="grid">
      ${renderProjectCards()}
    </div>
  </body>
</html>`;

const outputPath = path.join(__dirname, "../public/projects-static.html");
await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.writeFile(outputPath, html, "utf8");

console.log(`Generated ${outputPath}`);
