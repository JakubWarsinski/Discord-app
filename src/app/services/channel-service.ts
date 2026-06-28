import { BotClient } from '../client/bot-client';
import { botConfig } from '../../core/config/env';
import { AppError } from '../../core/errors/app-error';
import { BotChannel } from '../../shared/types/channel.type';
import {
	ChannelType,
	ForumChannel,
	ForumThreadChannel,
	GuildBasedChannel,
	MessageCreateOptions,
	TextChannel,
} from 'discord.js';

export class ChannelService {
	constructor(private readonly client: BotClient) {}

	private isTextChannel(channel: GuildBasedChannel): TextChannel {
		if (channel.type === ChannelType.GuildText) {
			return channel;
		}

		throw new AppError({
			scope: 'ChannelManager.isTextChannel',
			message: `Channel "${channel.name}" is not a text channel.`,
		});
	}

	private isForumChannel(channel: GuildBasedChannel): ForumChannel {
		if (channel.type === ChannelType.GuildForum) {
			return channel;
		}

		throw new AppError({
			scope: 'ChannelManager.isTextChannel',
			message: `Channel "${channel.name}" is not a forum channel.`,
		});
	}

	private async fetchChannel(name: BotChannel): Promise<GuildBasedChannel> {
		const channelId = botConfig.CHANNELS[name];

		const channel =
			this.client.channels.cache.get(channelId) ??
			(await this.client.channels.fetch(channelId));

		if (!channel || channel.isDMBased()) {
			throw new AppError({
				scope: 'ChannelManager.fetchChannel',
				message: `Channel "${name}" does not exist or is not accessible.`,
			});
		}

		return channel;
	}

	async getTextChannel(name: BotChannel): Promise<TextChannel> {
		const channel = await this.fetchChannel(name);

		return this.isTextChannel(channel);
	}

	async getForumChannel(name: BotChannel): Promise<ForumChannel> {
		const channel = await this.fetchChannel(name);

		return this.isForumChannel(channel);
	}

	async sendMessage(name: BotChannel, message: MessageCreateOptions) {
		const channel = await this.getTextChannel(name);

		return await channel.send(message);
	}

	async createForumPost(
		name: BotChannel,
		options: { title: string; message: MessageCreateOptions },
	): Promise<ForumThreadChannel> {
		const channel = await this.getForumChannel(name);

		return await channel.threads.create({
			name: options.title,
			message: options.message,
		});
	}
}
