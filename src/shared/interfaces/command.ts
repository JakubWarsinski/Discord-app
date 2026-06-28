import { ChatInputCommandInteraction, SlashCommandBuilder } from 'discord.js';
import { BotClient } from '../../app/client/bot-client';

export interface BotCommand {
	data: SlashCommandBuilder;
	execute(
		client: BotClient,
		interaction: ChatInputCommandInteraction,
	): Promise<void>;
}
