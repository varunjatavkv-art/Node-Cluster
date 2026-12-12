# Node-Cluster

A small Express app that demonstrates Node.js's built-in `cluster` module. The primary process forks one worker per CPU core, and every worker runs an Express server on the same port. Incoming requests are distributed across the workers.

## How it works

- `index.js` checks `cluster.isPrimary`.
  - **Primary process:** reads the number of CPU cores with `os.cpus().length` and forks one worker for each.
  - **Worker process:** starts an Express server listening on port `8000`.
- `GET /` returns a JSON message that includes the worker's process ID (`process.pid`). Repeated requests may return different PIDs, which shows that different workers handle them.

## Requirements

- Node.js 18 or later
- npm

## Installation

```bash
npm install
```

## Usage

```bash
node index.js
```

Each worker logs `server is running on port 8000` when it starts, so you will see one line per CPU core.

Then request the endpoint:

```bash
curl http://localhost:8000/
```

Example response:

```json
{ "message": "Server is running and the id is: 12345" }
```

Run the request several times to see different process IDs.

## API

| Method | Path | Description                                        |
| ------ | ---- | -------------------------------------------------- |
| GET    | `/`  | Returns a JSON message with the handling worker's PID |

## Project structure

```
.
├── index.js        # Cluster primary and Express worker logic
├── package.json    # Project metadata and dependencies (ES modules)
└── README.md
```

## Tech stack

- Node.js (ES modules, `cluster` and `os` built-ins)
- Express 5

## Notes

- The port (`8000`) is hardcoded in `index.js`.
- If a worker crashes, it is not restarted automatically.
