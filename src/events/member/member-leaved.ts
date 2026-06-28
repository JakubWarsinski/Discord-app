import { Events, GuildMember } from 'discord.js';
import { BotClient } from '../../app/client/bot-client';
import { BotEvent } from '../../shared/interfaces/event';
import { BotChannels } from '../../shared/types/channel.type';
import { botEmbedBuilder } from '../../shared/builders/embed-builder';

export const memberLeaved: BotEvent = {
	name: Events.GuildMemberRemove,

	async execute(client: BotClient, member: GuildMember) {
		const embed = botEmbedBuilder.createLeave(member);

		await client.channel.sendMessage(BotChannels.MEMBER_LEAVED, {
			embeds: [embed],
		});
	},
};
