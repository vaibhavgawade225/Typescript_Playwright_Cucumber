/**
 * Logger utility using Winston
 * Handles all logging for the automation framework
 */

import * as fs from 'fs';
import * as path from 'path';
import * as winston from 'winston';

const logsDir = path.join(process.cwd(), 'logs');

// Create logs directory if it doesn't exist
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.printf(({ level, message, timestamp, stack }) => {
      if (stack) {
        return `${timestamp} [${level.toUpperCase()}]: ${message}\n${stack}`;
      }
      return `${timestamp} [${level.toUpperCase()}]: ${message}`;
    })
  ),
  transports: [
    // Console transport
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ level, message, timestamp }) => {
          return `${timestamp} [${level}]: ${message}`;
        })
      ),
    }),
    // File transport for all logs
    new winston.transports.File({
      filename: path.join(logsDir, 'app.log'),
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
    // File transport for errors
    new winston.transports.File({
      filename: path.join(logsDir, 'error.log'),
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
  ],
});

export class Logger {
  static info(message: string): void {
    logger.info(message);
  }

  static warn(message: string, p0: Error): void {
    logger.warn(message);
  }

  static error(message: string, error?: Error): void {
    if (error) {
      logger.error(`${message}: ${error.message}`, { stack: error.stack });
    } else {
      logger.error(message);
    }
  }

  static debug(message: string): void {
    logger.debug(message);
  }

  static trace(message: string, data?: any): void {
    logger.debug(`${message}: ${JSON.stringify(data, null, 2)}`);
  }
}

export default logger;
