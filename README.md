# Task Manager API

A small REST API for managing tasks, built with Node.js and no external dependencies.

## Run

```bash
npm start
```

The API runs at http://localhost:3000

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |
| GET | `/tasks` | List tasks |
| POST | `/tasks` | Create a task with `{ "title": "Learn Node.js" }` |
| PATCH | `/tasks/:id` | Update title or completed status |
| DELETE | `/tasks/:id` | Delete a task |

## Tests

```bash
npm test
```
