type LogLevel = "debug" | "info" | "warn" | "error";

const isDev = import.meta.env.DEV;

function formatMessage(level: LogLevel, context: string, message: string) {
  const time = new Date().toISOString();
  return `[${time}] [${level.toUpperCase()}] [${context}] ${message}`;
}

type Logger = {
  debug: (message: string, ...args: unknown[]) => void;
  info: (message: string, ...args: unknown[]) => void;
  warn: (message: string, ...args: unknown[]) => void;
  error: (message: string, ...args: unknown[]) => void;
};

export function createLogger(context: string): Logger {
  return {
    debug: (message, ...args) => {
      if (isDev) console.debug(formatMessage("debug", context, message), ...args);
    },

    info: (message, ...args) => {
      if (isDev) console.info(formatMessage("info", context, message), ...args);
    },

    warn: (message, ...args) => {
      if (isDev) console.warn(formatMessage("warn", context, message), ...args);
    },

    error: (message, ...args) => {
      console.error(formatMessage("error", context, message), ...args);
    },
  };
}