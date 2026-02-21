/**
 * Simple logger utility — captures logs for console output
 * and can provide log context to the Failure Explainer.
 */

type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

interface LogEntry {
    timestamp: string;
    level: LogLevel;
    message: string;
}

class Logger {
    private logs: LogEntry[] = [];

    private log(level: LogLevel, message: string): void {
        const entry: LogEntry = {
            timestamp: new Date().toISOString(),
            level,
            message,
        };
        this.logs.push(entry);

        const prefix = `[${entry.timestamp}] [${level}]`;
        switch (level) {
            case 'ERROR':
                console.error(`${prefix} ${message}`);
                break;
            case 'WARN':
                console.warn(`${prefix} ${message}`);
                break;
            case 'DEBUG':
                console.debug(`${prefix} ${message}`);
                break;
            default:
                console.log(`${prefix} ${message}`);
        }
    }

    info(message: string): void {
        this.log('INFO', message);
    }

    warn(message: string): void {
        this.log('WARN', message);
    }

    error(message: string): void {
        this.log('ERROR', message);
    }

    debug(message: string): void {
        this.log('DEBUG', message);
    }

    /** Get all captured logs as a formatted string (for LLM context) */
    getLogContext(): string {
        return this.logs
            .map((e) => `[${e.timestamp}] [${e.level}] ${e.message}`)
            .join('\n');
    }

    /** Clear captured logs (call between tests) */
    clear(): void {
        this.logs = [];
    }
}

export const logger = new Logger();
