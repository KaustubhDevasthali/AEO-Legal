# AEO Legal

Contract review, legal evidence and obligations. Legal is the first product slated for functional development. The current starter exposes service health and product metadata.

## Docker

From this folder, run `docker compose up --build` and open <http://127.0.0.1:5171>. The frontend proxies `/api/v1/info` to the backend on the Compose network. Run `docker compose down` to stop the stack.

## Local Development

Use Python 3.11+ and Node.js 24. Run the backend and frontend in separate terminals from this product directory.

```sh
cd backend
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -e '.[test]'
python -m uvicorn aeo_legal.main:app --reload --host 127.0.0.1 --port 8001
```

```sh
cd frontend
npm ci --no-audit --no-fund
npm run dev
```

Open <http://127.0.0.1:5171>. The local backend serves `/healthz`, `/api/v1/info` and API documentation at `/docs` on port 8001.

## Configuration And Checks

Copy `.env.example` to `.env` to customize Compose settings. `AEO_FRONTEND_PORT` controls the published port. `AEO_ENVIRONMENT` labels the running backend and defaults to `development`. For native runs, export these variables in the relevant terminals. If you change the native backend port, match the Uvicorn `--port` value and the frontend's `AEO_API_PORT` proxy target.

With the backend environment active, run `python -m pytest` from `backend/`. From `frontend/`, run `npm test` and `npm run build`.

## Repository

This application is available under the [MIT license](LICENSE). Its GitHub Actions workflow runs the backend and frontend checks and validates Docker Compose when this directory is the repository root.
