import {
	SlashCommandBuilder,
	ChatInputCommandInteraction,
	MessageFlags,
} from 'discord.js';
import { botConfig } from '../core/config/env';
import { AppError } from '../core/errors/app-error';
import { BotClient } from '../app/client/bot-client';
import { BotRoles } from '../shared/types/role.type';
import { BotCommand } from '../shared/interfaces/command';
import { BotChannels } from '../shared/types/channel.type';
import { botEmbedBuilder } from '../shared/builders/embed-builder';

export const getArtist: BotCommand = {
	data: new SlashCommandBuilder()
		.setName('artist')
		.setDescription('Create your own gallery and become an artist.'),

	async execute(client: BotClient, interaction: ChatInputCommandInteraction) {
		await interaction.deferReply({ flags: MessageFlags.Ephemeral });

		const user = await client.member.getMember(interaction.user.id);

		if (user.roles.cache.has(botConfig.ROLES.artist)) {
			throw new AppError({ message: 'You already have the artist role!' });
		}

		user.roles.add(await client.role.getRole(BotRoles.ARTIST));

		const embed = botEmbedBuilder.createArtist(user);

		const message = await client.channel.createForumPost(
			BotChannels.GALLERIES,
			{ title: `${user.displayName}'s gallery`, message: { embeds: [embed] } },
		);

		await interaction.editReply({
			content: `Your artist gallery has been created! [Go to gallery](${message.url})`,
		});
	},
};
