# Comé que Tá Frontend

A Capacitor + React app, built with Vite.

## Requirements

- Node.js 22+
- [pnpm](https://pnpm.io/)

## Setup

Install dependencies:

```bash
pnpm install
```

## Development

Start the dev server:

```bash
pnpm start
```

## Build

Build for production (output in `dist/`):

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

## API client generation

This project uses [openapi-typescript](https://openapi-ts.dev/) and [TanStack Query](https://tanstack.com/query) (via `openapi-react-query`) to generate a typed API client from the backend's OpenAPI schema.

The backend is expected at `../comequeta-backend` and must have its dependencies installed via `uv sync`.

To regenerate the API types from the backend schema:

```bash
pnpm generate:api
```

This writes `openapi.json` (the exported schema, gitignored) and regenerates `src/api/schema.d.ts`. The typed client is available from `src/api/client.ts` via the `$api` object, which exposes TanStack Query hooks (e.g. `$api.useQuery("get", "/health")`).
