const http = require("node:http");

function createServer() {
  const tasks = [];
  let nextId = 1;

  return http.createServer((req, res) => {
    const send = (status, data) => {
      res.writeHead(status, { "Content-Type": "application/json" });
      res.end(JSON.stringify(data));
    };

    const url = new URL(req.url, "http://localhost");
    const match = url.pathname.match(/^\/tasks\/(\d+)$/);

    if (req.method === "GET" && url.pathname === "/health") {
      return send(200, { status: "ok" });
    }
    if (req.method === "GET" && url.pathname === "/tasks") {
      return send(200, tasks);
    }
    if (req.method === "POST" && url.pathname === "/tasks") {
      let body = "";
      req.on("data", (chunk) => { body += chunk; });
      req.on("end", () => {
        try {
          const { title } = JSON.parse(body || "{}");
          if (!title || !String(title).trim()) {
            return send(400, { error: "title is required" });
          }
          const task = { id: nextId++, title: String(title).trim(), completed: false };
          tasks.push(task);
          return send(201, task);
        } catch {
          return send(400, { error: "invalid JSON" });
        }
      });
      return;
    }
    if (match && req.method === "PATCH") {
      const task = tasks.find((item) => item.id === Number(match[1]));
      if (!task) return send(404, { error: "task not found" });
      let body = "";
      req.on("data", (chunk) => { body += chunk; });
      req.on("end", () => {
        try {
          const updates = JSON.parse(body || "{}");
          if (typeof updates.completed === "boolean") task.completed = updates.completed;
          if (updates.title) task.title = String(updates.title).trim();
          return send(200, task);
        } catch {
          return send(400, { error: "invalid JSON" });
        }
      });
      return;
    }
    if (match && req.method === "DELETE") {
      const index = tasks.findIndex((item) => item.id === Number(match[1]));
      if (index === -1) return send(404, { error: "task not found" });
      tasks.splice(index, 1);
      return send(200, { deleted: true });
    }
    return send(404, { error: "not found" });
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer().listen(port, () => {
    console.log(`Task Manager API running at http://localhost:${port}`);
  });
}

module.exports = { createServer };
