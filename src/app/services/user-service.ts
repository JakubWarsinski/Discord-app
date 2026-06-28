import { GuildMember } from 'discord.js';
import { BotClient } from '../client/bot-client';
import { AppError } from '../../core/errors/app-error';

export class MemberService {
	constructor(private readonly client: BotClient) {}

	async getMember(id: string): Promise<GuildMember> {
		const guild = await this.client.getGuild();

		const member =
			guild.members.cache.get(id) ?? (await guild.members.fetch(id));

		if (!member) {
			throw new AppError({
				scope: 'MemberService.getMember',
				message: `Member with id: "${id}" does not exist.`,
			});
		}

		return member;
	}
}
