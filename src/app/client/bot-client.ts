import { botConfig } from '../../core/config/env';
import { AppError } from '../../core/errors/app-error';
import { RoleService } from '../services/role-service';
import { MemberService } from '../services/user-service';
import { ChannelService } from '../services/channel-service';
import { MessageService } from '../services/message-service';
import { Client, Collection, GatewayIntentBits, Guild } from 'discord.js';
import { SystemRepository } from '../../core/database/repositories/system-repository';
import { VerificationRepository } from '../../core/database/repositories/verification-repository';
import { BotCommand } from '../../shared/interfaces/command';
import { getColor } from '../../commands/roles';
import { getArtist } from '../../commands/artist';
import { database } from '../../core/database/database';

export class BotClient extends Client {
	readonly role = new RoleService(this);
	readonly member = new MemberService(this);
	readonly channel = new ChannelService(this);
	readonly system = new SystemRepository(database);
	readonly message = new MessageService(this.channel);
	readonly verify = new VerificationRepository(database);
	readonly commands = new Collection<string, BotCommand>();

	constructor() {
		super({
			intents: [
				GatewayIntentBits.Guilds,
				GatewayIntentBits.GuildMembers,
				GatewayIntentBits.GuildMessages,
				GatewayIntentBits.MessageContent,
			],
		});

		this.commands.set(getColor.data.name, getColor);
		this.commands.set(getArtist.data.name, getArtist);
	}

	async getGuild(): Promise<Guild> {
		const cached = this.guilds.cache.get(botConfig.SERVER.GUILD_ID);
		if (cached) {
			return cached;
		}

		const fetched = await this.guilds.fetch(botConfig.SERVER.GUILD_ID);
		if (!fetched) {
			throw new AppError({
				scope: 'BotClient.getGuild',
				message: 'Guild not found.',
			});
		}

		return fetched;
	}

	getCommand(name: string): BotCommand {
		const command = this.commands.get(name);

		if (!command) {
			throw new AppError({
				scope: 'BotClient.getCommand',
				message: 'command not found.',
			});
		}

		return command;
	}
}
