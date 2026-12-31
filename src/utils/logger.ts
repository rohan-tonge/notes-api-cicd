import winston from "winston";
import { ENV } from "../config/ENV.js";

export const logger = winston.createLogger({
  level: ENV.LOG_LEVEL ?? "http",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.colorize(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${level} [${timestamp}]: ${message}`;
    }),
  ),
  transports: [new winston.transports.Console()],
});
