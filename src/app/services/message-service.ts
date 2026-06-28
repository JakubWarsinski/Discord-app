import { Message } from 'discord.js';
import { ChannelService } from './channel-service';
import { AppError } from '../../core/errors/app-error';
import { BotChannel } from '../../shared/types/channel.type';

export class MessageService {
	constructor(private readonly channel: ChannelService) {}

	async getMessage(name: BotChannel, messageId: string): Promise<Message> {
		const channel = await this.channel.getTextChannel(name);

		const message =
			channel.messages.cache.get(messageId) ??
			(await channel.messages.fetch(messageId));

		if (!message) {
			throw new AppError({
				scope: 'MessageManager.getMessage',
				message: `Message "${name}" does not exist.`,
			});
		}

		return message;
	}

	async deleteMessage(name: BotChannel, messageId: string) {
		const message = await this.getMessage(name, messageId);

		if (!message.deletable) {
			throw new AppError({
				scope: 'MessageManager.deleteMessage',
				message: `Unable to delete message "${name}".`,
			});
		}

		return await message.delete();
	}
}
