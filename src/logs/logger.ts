type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogPayload {
  message: string;
  context?: Record<string, unknown>;
}

function writeLog(level: LogLevel, payload: LogPayload) {
  const content = [`[PulseDataScreen]`, payload.message];

  if (payload.context) {
    console[level](...content, payload.context);
    return;
  }

  console[level](...content);
}

export const logger = {
  debug(message: string, context?: Record<string, unknown>) {
    writeLog('debug', { message, context });
  },
  info(message: string, context?: Record<string, unknown>) {
    writeLog('info', { message, context });
  },
  warn(message: string, context?: Record<string, unknown>) {
    writeLog('warn', { message, context });
  },
  error(message: string, context?: Record<string, unknown>) {
    writeLog('error', { message, context });
  },
};
