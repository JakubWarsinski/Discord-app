import { AppError } from './app-error';
import { logger } from '../logger/logger';

export function handleAppError(error: unknown, context = 'Unknown'): void {
	if (error instanceof AppError) {
		logger.error(error.scope, error.message, error.cause);
		return;
	}

	if (error instanceof Error) {
		logger.error(context, error.message, error.cause);
		return;
	}

	logger.error(context, 'Unknown error.', error);
	return;
}
