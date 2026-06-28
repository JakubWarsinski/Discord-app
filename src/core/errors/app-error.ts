type AppErrorParams = { message: string; scope?: string; cause?: unknown };

export class AppError extends Error {
	public readonly scope: string;

	constructor(params: AppErrorParams) {
		super(params.message);

		this.name = 'AppError';
		this.scope = params.scope ?? 'Error';
		this.cause = params.cause;

		(Error as any).captureStackTrace?.(this, AppError);
	}
}
