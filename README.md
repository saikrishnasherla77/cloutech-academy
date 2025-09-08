# Web application

Initialized repository.

## Docker

Create a `.env` file in the project root with Postgres and pgAdmin credentials (see variables in `docker-compose.yml`). Then run:

```bash
docker compose up -d --build
```

Services:

- Web (React static site via Nginx): http://localhost:3000
- Postgres: localhost:5432 (db `consultancy`, user `consult` as defaults)
- pgAdmin: http://localhost:5050 (login with `PGADMIN_EMAIL` / `PGADMIN_PASSWORD`)
- Server API (Express): http://localhost:8080 (health: `/healthz`, contact POST: `/api/contact`)

The client uses `REACT_APP_API_BASE` to call the API. This is set in `docker-compose.yml`.
