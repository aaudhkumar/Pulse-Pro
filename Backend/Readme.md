# Poll Backend

A production-ready Node.js backend for a polling application with real-time analytics using Redis and Socket.io, and durable storage in MongoDB.

**Status**: Maintenance / development

**Tech stack**: Node.js, Express, MongoDB (Mongoose), Redis, Socket.io, Zod, Pino

**Repository layout**

- `src/` : Application source code
  - `config/` : DB, Redis, Passport initialization
  - `controllers/` : HTTP controllers
  - `models/` : Mongoose models
  - `routes/` : Express route definitions
  - `services/` : Business logic and real-time broadcasting
  - `sockets/` : Socket.io handlers
  - `utils/` : Helpers, logger, error classes
- `scripts/` : Utility scripts (e.g. `strip-comments.js`)

**Quickstart (local)**

Prerequisites

- Node.js 18+ and npm
- Docker (optional - for running MongoDB/Redis locally)

1. Install dependencies

```bash
npm install
```

2. Configure environment

Create a `.env` file based on `.env.example` and set these required variables:

- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret (no surrounding whitespace)
- `REDIS_URL` - Redis connection URL
- `NODE_ENV` - `development` | `production` | `test`
- `CLIENT_URL` - Frontend origins (comma-separated)

Optional environment variables

- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` - for OAuth
- `JWT_EXPIRES_IN` - token expiry (default `15m`)
- `TRUST_PROXY_HOPS` - number of trusted proxy hops
- `PORT` - server port (default `8080`)
- `LOG_LEVEL` - pino log level (default `info`)

3. (Optional) Start local infra via Docker

```bash
npm run dbup
# ... when done:
npm run dbdown
```

4. Start the server

```bash
npm start
```

This runs `node src/server.js` as defined in `package.json`.

Runtime notes

- The server bootstraps MongoDB and Redis connections on start.
- Socket.io is initialized with a Redis adapter for horizontal scaling.

Backups and comment removal

- A script `scripts/strip-comments.js` was added to remove comments from all `.js` files under `src` and to save original files under `.comment-backups/`.
- To restore a file from backup, copy it back, for example:

```bash
cp ".comment-backups/src/utils/logger.js" "src/utils/logger.js"
```

Developer workflow

- Add routes in `src/routes/` and controllers in `src/controllers/`.
- Keep business logic in `src/services/` and use `src/models/` for Mongoose schemas.

Useful commands

- `npm install` - install dependencies
- `npm start` - start server
- `npm run dbup` - start local DB/Redis via Docker Compose
- `npm run dbdown` - stop local infra and remove volumes

Troubleshooting

- If `node` complains about ES module vs CommonJS, note `package.json` has `"type": "module"` and scripts should use ESM imports.
- Ensure `JWT_SECRET` has no leading/trailing whitespace (the bootstrap validates this).

Contributing

- Open an issue or PR. Follow the existing project structure.

License

- See `package.json` for licensing information.
