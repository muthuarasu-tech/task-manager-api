const test = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("./server");

test("task API creates, lists, updates, and deletes tasks", async (t) => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;

  const created = await fetch(`${base}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Learn Node.js" }),
  });
  assert.equal(created.status, 201);
  const task = await created.json();
  assert.equal(task.title, "Learn Node.js");

  const list = await (await fetch(`${base}/tasks`)).json();
  assert.equal(list.length, 1);

  const updated = await fetch(`${base}/tasks/${task.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: true }),
  });
  assert.equal((await updated.json()).completed, true);

  const deleted = await fetch(`${base}/tasks/${task.id}`, { method: "DELETE" });
  assert.equal(deleted.status, 200);
});
