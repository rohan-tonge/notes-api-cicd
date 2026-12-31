import "dotenv/config";

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  throw new Error("MONGODB_URI is required");
}

const port = process.env.PORT;
const logLevel = process.env.LOG_LEVEL;

export const ENV = Object.freeze({
  MONGODB_URI: mongoUri,
  ...(port ? { PORT: Number(port) } : {}),
  ...(logLevel ? { LOG_LEVEL: logLevel } : {}),
});
