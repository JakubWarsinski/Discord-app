import { loadCommands } from './app/bootstrap/load-commands';
import { loadEvents } from './app/bootstrap/load-events';
import { BotClient } from './app/client/bot-client';
import { botConfig } from './core/config/env';
import { logger } from './core/logger/logger';

async function main() {
	const client = new BotClient();

	await loadCommands(client);
	await loadEvents(client);

	await client.login(botConfig.SERVER.BOT_TOKEN);
}

main().catch((error) => {
	if (error instanceof Error) {
		logger.error('main', error.message, error.cause);
		return;
	}

	logger.error('main', error);
});
