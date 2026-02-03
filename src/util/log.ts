import { APP_NAME } from "../meta";

const logLevel = ["debug", "info", "warn", "error"] as const;

type LogLevelType = (typeof logLevel)[number];

const logFunc: Record<LogLevelType, (...args: unknown[]) => void> = {
  debug: console.debug,
  info: console.info,
  warn: console.warn,
  error: console.error,
} as const;

const log = (level: LogLevelType = "debug", ...args: unknown[]) => {
  logFunc[level](`[${APP_NAME}]`, ...args);
};

export const debug = (...args: unknown[]) => log("debug", ...args);
export const info = (...args: unknown[]) => log("info", ...args);
export const warn = (...args: unknown[]) => log("warn", ...args);
export const error = (...args: unknown[]) => log("error", ...args);
