import { REST, Routes } from 'discord.js';
import { logger } from '../../core/logger/logger';
import { botConfig } from '../../core/config/env';
import { BotClient } from '../client/bot-client';

export async function loadCommands(client: BotClient) {
	logger.info('loadCommands', 'Registering slash commands...');

	const body = client.commands.map((command) => command.data.toJSON());

	try {
		const rest = new REST({ version: '10' }).setToken(
			botConfig.SERVER.BOT_TOKEN,
		);

		await rest.put(
			Routes.applicationGuildCommands(
				botConfig.SERVER.CLIENT_ID,
				botConfig.SERVER.GUILD_ID,
			),
			{ body },
		);

		logger.success(
			loadCommands.name,
			'Slash commands successfully registered.',
		);
	} catch (error) {
		logger.error(
			loadCommands.name,
			'Failed to register slash commands.',
			error,
		);

		throw error;
	}
}
