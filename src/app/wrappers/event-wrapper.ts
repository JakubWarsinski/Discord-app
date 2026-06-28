import { BotClient } from '../client/bot-client';
import { BotEvent } from '../../shared/interfaces/event';
import { handleAppError } from '../../core/errors/handle-error';

export function eventWrapper(event: BotEvent, client: BotClient) {
	return async (...args: unknown[]) => {
		try {
			await event.execute(client, ...args);
		} catch (error) {
			handleAppError(error, `Event: ${event.name}`);
		}
	};
}
