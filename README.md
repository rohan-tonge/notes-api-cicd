# Notes API

An Express and TypeScript CRUD API backed by MongoDB. Morgan records HTTP
requests through Winston.

## Run locally

1. Start MongoDB and copy `.env.example` to `.env`.
2. Install dependencies with `npm install`.
3. Start in watch mode with `npm run dev`, or compile with `npm run build` and
   run the compiled server with `npm start`.

The server listens on port `3000` by default. Set `PORT` to change it and
`LOG_LEVEL` to configure Winston's log level.

## API

All note endpoints are under `/api/notes`. A note has required, non-empty
`title` and `content` strings.

| Method | Path | Operation |
| --- | --- | --- |
| `POST` | `/api/notes` | Create a note |
| `GET` | `/api/notes` | List notes |
| `GET` | `/api/notes/:id` | Read one note |
| `PATCH` | `/api/notes/:id` | Update a note |
| `DELETE` | `/api/notes/:id` | Delete a note |
