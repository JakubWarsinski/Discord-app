import { Role } from 'discord.js';
import { BotClient } from '../client/bot-client';
import { botConfig } from '../../core/config/env';
import { AppError } from '../../core/errors/app-error';
import { BotRole } from '../../shared/types/role.type';

export class RoleService {
	constructor(private readonly client: BotClient) {}

	async getRole(name: BotRole): Promise<Role> {
		const roleId = botConfig.ROLES[name];

		const guild = await this.client.getGuild();

		const role =
			guild.roles.cache.get(roleId) ?? (await guild.roles.fetch(roleId));

		if (!role) {
			throw new AppError({
				scope: 'RoleManager.getRole',
				message: `Role "${name}" does not exist.`,
			});
		}

		return role;
	}
}
