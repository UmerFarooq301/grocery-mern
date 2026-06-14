import winston from "winston";
import { env } from "../config/env.js";

const { combine, timestamp, printf, colorize, errors } = winston.format;

const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level}]: ${stack || message}`;
});

const devTransports = [
  new winston.transports.Console({
    format: combine(
      colorize({ all: true }),
      timestamp({ format: "HH:mm:ss" }),
      errors({ stack: true }),
      logFormat
    ),
  }),
];

const prodTransports = [
  new winston.transports.File({
    filename: "logs/error.log",
    level: "error",
    format: combine(timestamp(), errors({ stack: true }), winston.format.json()),
  }),
  new winston.transports.File({
    filename: "logs/combined.log",
    format: combine(timestamp(), winston.format.json()),
  }),
];

export const logger = winston.createLogger({
  level: env.NODE_ENV === "production" ? "warn" : "debug",
  transports: env.NODE_ENV === "production" ? prodTransports : devTransports,
  exceptionHandlers: [
    new winston.transports.File({ filename: "logs/exceptions.log" }),
  ],
});