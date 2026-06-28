import { Events, Message } from 'discord.js';
import { BotClient } from '../../app/client/bot-client';
import { BotEvent } from '../../shared/interfaces/event';
import { BotChannels } from '../../shared/types/channel.type';
import { shouldProcessMessage } from '../../core/utils/message-util';
import { botEmbedBuilder } from '../../shared/builders/embed-builder';

export const messageCreate: BotEvent = {
	name: Events.MessageCreate,

	async execute(client: BotClient, message: Message) {
		if (!shouldProcessMessage(message)) return;

		const embed = botEmbedBuilder.createNewMessage(message);

		await client.channel.sendMessage(BotChannels.MESSAGES_CREATED, {
			embeds: [embed],
		});
	},
};
