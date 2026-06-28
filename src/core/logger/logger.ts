export const LogLevel = {
	Success: 'SUCCESS',
	Info: 'INFO',
	Warning: 'WARNING',
	Error: 'ERROR',
} as const;

export type LogLevel = (typeof LogLevel)[keyof typeof LogLevel];

const colors = {
	reset: '\x1b[0m',
	green: '\x1b[32m',
	gray: '\x1b[90m',
	yellow: '\x1b[33m',
	red: '\x1b[31m',
	cyan: '\x1b[36m',
	white: '\x1b[37m',
} as const;

export class Logger {
	private getTime(): string {
		return new Date().toLocaleTimeString('pl-PL', {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
		});
	}

	private format(
		level: LogLevel,
		color: string,
		scope: string,
		message: string,
	): string {
		const time = this.getTime();

		return (
			`${colors.gray}[${time}]${colors.reset} ` +
			`${color}[${level}]${colors.reset} ` +
			`${colors.cyan}[${scope}]${colors.reset} ` +
			`${message}`
		);
	}

	private write(
		level: LogLevel,
		color: string,
		scope: string,
		message: string,
		writer: (
			message?: unknown,
			...optionalParams: unknown[]
		) => void = console.log,
	): void {
		writer(this.format(level, color, scope, message));
	}

	private formatError(error: unknown): string {
		if (error instanceof Error) {
			return error.stack ?? error.message;
		}

		if (typeof error === 'string') {
			return error;
		}

		try {
			return JSON.stringify(error, null, 2);
		} catch {
			return String(error);
		}
	}

	success(scope: string, message: string): void {
		this.write(LogLevel.Success, colors.green, scope, message, console.log);
	}

	info(scope: string, message: string): void {
		this.write(LogLevel.Info, colors.white, scope, message, console.log);
	}

	warn(scope: string, message: string): void {
		this.write(LogLevel.Warning, colors.yellow, scope, message, console.warn);
	}

	error(scope: string, message: string, error?: unknown): void {
		this.write(LogLevel.Error, colors.red, scope, message, console.error);

		if (error) {
			console.error(this.formatError(error));
		}
	}
}

export const logger = new Logger();
