import express, { type ErrorRequestHandler } from "express";
import morgan from "morgan";
import { connectToDatabase } from "./config/DB.js";
import { ENV } from "./config/ENV.js";
import { notesRouter } from "./notes.routes.js";
import { logger } from "./utils/logger.js";

export const app = express();

app.use(express.json());
app.use(
  morgan("combined", {
    stream: {
      write: (message: string) => logger.http(message.trim()),
    },
  }),
);

app.get("/api/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});
app.get("/greet", (_request, response) => {
  response.status(200).json({ message: "Hello, welcome to the Notes API!" });
});
app.use("/api/notes", notesRouter);

app.use((_request, response) => {
  response.status(404).json({ error: "Route not found" });
});

const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    response.status(400).json({ error: "Invalid JSON body" });
    return;
  }

  logger.error(
    `Unhandled request error: ${
      error instanceof Error ? error.message : String(error)
    }`,
  );
  response.status(500).json({ error: "Internal server error" });
};
app.use(errorHandler);

async function startServer(): Promise<void> {
  try {
    await connectToDatabase();
    const port = ENV.PORT ?? 3000;
    app.listen(port, () => {
      logger.info(`Notes API listening on port ${port}`);
    });
  } catch (error) {
    logger.error(
      `Failed to connect to MongoDB: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
    process.exitCode = 1;
  }
}

void startServer();
