import { BotClient } from '../app/client/bot-client';
import { BotCommand } from '../shared/interfaces/command';
import { SlashCommandBuilder, ChatInputCommandInteraction } from 'discord.js';
import { getColorModal } from '../interactions/verification/modals/color-manager';

export const getColor: BotCommand = {
	data: new SlashCommandBuilder()
		.setName('colors')
		.setDescription("Choose the color you'll use when chatting on the server."),

	async execute(client: BotClient, interaction: ChatInputCommandInteraction) {
		const user = await client.member.getMember(interaction.user.id);

		const modal = getColorModal(user);

		await interaction.showModal(modal);
	},
};
