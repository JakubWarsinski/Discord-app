import { Events } from 'discord.js';
import { logger } from '../../core/logger/logger';
import { BotClient } from '../../app/client/bot-client';
import { BotEvent } from '../../shared/interfaces/event';
import { setUpVerification } from '../../app/bootstrap/create-verify-message';

export const ready: BotEvent = {
	name: Events.ClientReady,
	once: true,

	async execute(client: BotClient) {
		await setUpVerification(client);

		return logger.success(
			'ready',
			'Client successfully logged in and is ready.',
		);
	},
};
