import { Events, Message } from 'discord.js';
import { BotClient } from '../../app/client/bot-client';
import { BotEvent } from '../../shared/interfaces/event';
import { BotChannels } from '../../shared/types/channel.type';
import { botEmbedBuilder } from '../../shared/builders/embed-builder';
import {
	isMessageUpdate,
	shouldProcessMessage,
} from '../../core/utils/message-util';

export const messageEdit: BotEvent = {
	name: Events.MessageUpdate,

	async execute(client: BotClient, oldMessage: Message, newMessage: Message) {
		if (!shouldProcessMessage(newMessage)) return;

		if (!isMessageUpdate(oldMessage, newMessage)) return;

		const embed = botEmbedBuilder.createEditMessage(oldMessage, newMessage);

		await client.channel.sendMessage(BotChannels.MESSAGES_EDITED, {
			embeds: [embed],
		});
	},
};
