import { botIds } from '../../../core/config/ids';
import { BotRoles } from '../../../shared/types/role.type';
import { BotClient } from '../../../app/client/bot-client';
import { MessageFlags, ModalSubmitInteraction } from 'discord.js';

type ColorRole =
	| 'none'
	| 'pink'
	| 'yellow'
	| 'blue'
	| 'orange'
	| 'purple'
	| 'brown'
	| 'cyan';

export async function getColorForm(
	client: BotClient,
	interaction: ModalSubmitInteraction,
) {
	const [action, userId] = interaction.customId.split(':');

	if (action !== botIds.modals.color) return;

	await interaction.deferReply({ flags: MessageFlags.Ephemeral });

	const user = await client.member.getMember(userId);

	const selected = interaction.fields.getStringSelectValues(
		'select',
	)[0] as ColorRole;

	const colorRoles = await Promise.all([
		client.role.getRole(BotRoles.PINK),
		client.role.getRole(BotRoles.YELLOW),
		client.role.getRole(BotRoles.BLUE),
		client.role.getRole(BotRoles.ORANGE),
		client.role.getRole(BotRoles.PURPLE),
		client.role.getRole(BotRoles.BROWN),
		client.role.getRole(BotRoles.CYAN),
	]);

	await user.roles.remove(colorRoles);

	if (selected !== 'none') {
		const role = await client.role.getRole(selected);
		await user.roles.add(role);
	}

	await interaction.editReply({ content: 'Your color has been updated.' });
}
