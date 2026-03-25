import cookieParser from "cookie-parser";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  articles,
  getArticleById,
  getAuthorName,
  getLeadName,
  getProjectById,
  getProjectsForUser,
  getUserByCredentials,
  getUserById,
  projects,
  team,
} from "../../data/data.ts";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "../public")));

function pageTemplate(title: string, body: string): string {
  return `<!doctype html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>${title}</title>
      <style>
        body { font-family: system-ui, sans-serif; max-width: 980px; margin: 0 auto; padding: 2rem; line-height: 1.5; }
        nav { display: flex; gap: 1rem; margin-bottom: 2rem; flex-wrap: wrap; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; }
        .card { border: 1px solid #d4d4d8; border-radius: 12px; padding: 1rem; background: #fff; }
        .muted { color: #52525b; }
        .badge { display: inline-block; padding: 0.2rem 0.6rem; border-radius: 999px; border: 1px solid #d4d4d8; }
        input, button { font: inherit; padding: 0.65rem 0.8rem; }
      </style>
    </head>
    <body>
      <nav>
        <a href="/">Home</a>
        <a href="/projects">Projects</a>
        <a href="/articles">Articles</a>
        <a href="/team">Team</a>
        <a href="/projects/csr">CSR</a>
        <a href="/projects/ssr">SSR</a>
        <a href="/projects-static.html">SSG</a>
      </nav>
      ${body}
    </body>
  </html>`;
}

app.get("/", (_req, res) => {
  res.type("html").send(
    pageTemplate(
      "TeamHub",
      `
      <h1>TeamHub</h1>
      <p class="muted">Internal engineering intranet</p>
      <section class="grid">
        <article class="card">
          <h2>Projects</h2>
          <p id="project-count">Loading...</p>
        </article>
        <article class="card">
          <h2>Articles</h2>
          <p>${articles.length}</p>
        </article>
        <article class="card">
          <h2>Team Size</h2>
          <p>${team.length}</p>
        </article>
      </section>

      <script>
        const countEl = document.getElementById("project-count");
        countEl.textContent = "${projects.length}";
        fetch("/api/projects")
          .then((res) => {
            if (!res.ok) throw new Error("Failed");
            return res.json();
          })
          .then((data) => {
            countEl.textContent = String(data.length);
          })
          .catch(() => {
            countEl.textContent = "Projects unavailable";
          });
      </script>
    `,
    ),
  );
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, ts: new Date().toISOString() });
});

app.get("/api/projects", (_req, res) => {
  res.json(projects);
});

app.get("/api/articles", (_req, res) => {
  res.json(articles);
});

app.get("/api/team", (_req, res) => {
  res.json(team);
});

app.get("/api/projects/:id", (req, res) => {
  const project = getProjectById(req.params.id);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }

  return res.json({
    ...project,
    leadName: getLeadName(project.leadId),
  });
});

app.get("/api/articles/:id", (req, res) => {
  const article = getArticleById(req.params.id);
  if (!article) {
    return res.status(404).json({ error: "Article not found" });
  }

  return res.json({
    ...article,
    authorName: getAuthorName(article.authorId),
  });
});

app.get("/people", (_req, res) => {
  res.redirect(301, "/team");
});

app.get("/set-theme", (_req, res) => {
  res.cookie("theme", "light", {
    httpOnly: true,
    path: "/",
  });

  res.json({ ok: true });
});

app.get("/projects", (_req, res) => {
  const cards = projects
    .map(
      (project) => `
      <article class="card">
        <h2><a href="/api/projects/${project.id}">${project.name}</a></h2>
        <p><span class="badge">${project.status}</span></p>
        <p><strong>Lead:</strong> ${getLeadName(project.leadId)}</p>
        <p><strong>Tech:</strong> ${project.techStack.join(", ")}</p>
        <p>${project.summary}</p>
      </article>`,
    )
    .join("");

  res
    .type("html")
    .send(
      pageTemplate(
        "Projects",
        `<h1>Projects</h1><div class="grid">${cards}</div>`,
      ),
    );
});

app.get("/articles", (_req, res) => {
  const list = articles
    .map(
      (article) => `
      <article class="card">
        <h2>${article.title}</h2>
        <p><strong>Author:</strong> ${getAuthorName(article.authorId)}</p>
        <p><strong>Date:</strong> ${article.date}</p>
        <p>${article.body}</p>
      </article>`,
    )
    .join("");

  res
    .type("html")
    .send(
      pageTemplate(
        "Articles",
        `<h1>Articles</h1><div class="grid">${list}</div>`,
      ),
    );
});

app.get("/team", (_req, res) => {
  const list = team
    .map(
      (member) => `
      <article class="card">
        <h2>${member.name}</h2>
        <p><strong>Role:</strong> ${member.role}</p>
        <p><strong>Department:</strong> ${member.department}</p>
        <p><strong>Email:</strong> ${member.email}</p>
      </article>`,
    )
    .join("");

  res
    .type("html")
    .send(pageTemplate("Team", `<h1>Team</h1><div class="grid">${list}</div>`));
});

app.get("/projects/csr", (_req, res) => {
  res.type("html").send(
    pageTemplate(
      "Projects CSR",
      `
      <h1>Projects - CSR</h1>
      <div id="project-list" class="grid"></div>

      <script>
        fetch("/api/projects")
          .then((res) => res.json())
          .then((items) => {
            const root = document.getElementById("project-list");
            root.innerHTML = items.map((project) => \`
              <article class="card">
                <h2>\${project.name}</h2>
                <p><strong>Status:</strong> \${project.status}</p>
                <p><strong>Lead ID:</strong> \${project.leadId}</p>
                <p><strong>Tech:</strong> \${project.techStack.join(", ")}</p>
              </article>
            \`).join("");
          })
          .catch(() => {
            document.getElementById("project-list").innerHTML = "<p>Projects unavailable</p>";
          });
      </script>
    `,
    ),
  );
});

app.get("/projects/ssr", (_req, res) => {
  const cards = projects
    .map(
      (project) => `
      <article class="card">
        <h2>${project.name}</h2>
        <p><strong>Status:</strong> ${project.status}</p>
        <p><strong>Lead:</strong> ${getLeadName(project.leadId)}</p>
        <p><strong>Tech:</strong> ${project.techStack.join(", ")}</p>
      </article>`,
    )
    .join("");

  res
    .type("html")
    .send(
      pageTemplate(
        "Projects SSR",
        `<h1>Projects - SSR</h1><div class="grid">${cards}</div>`,
      ),
    );
});

app.post("/login", (req, res) => {
  const { username, password } = req.body as {
    username?: string;
    password?: string;
  };

  const user = getUserByCredentials(username ?? "", password ?? "");
  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  res.cookie("session", user.id, {
    httpOnly: true,
    path: "/",
    sameSite: "strict",
  });

  return res.json({ ok: true });
});

app.get("/me", (req, res) => {
  const sessionId = req.cookies.session as string | undefined;
  const user = sessionId ? getUserById(sessionId) : undefined;

  if (!user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  return res.json({
    id: user.id,
    name: user.name,
    role: user.role,
    department: user.department,
    email: user.email,
    projects: getProjectsForUser(user.id),
  });
});

app.post("/logout", (_req, res) => {
  res.clearCookie("session", { path: "/" });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
});
