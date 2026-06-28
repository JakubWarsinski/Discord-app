import { botIds } from '../../../core/config/ids';
import { BotRoles } from '../../../shared/types/role.type';
import { BotClient } from '../../../app/client/bot-client';
import { ButtonInteraction, MessageFlags } from 'discord.js';

export async function verifyModalAcceptButton(
	client: BotClient,
	interaction: ButtonInteraction,
) {
	const [action, userId] = interaction.customId.split(':');

	if (action !== botIds.buttons.verifyAccept) return;

	await interaction.deferReply({ flags: MessageFlags.Ephemeral });

	await client.verify.deleteUserById(userId);

	await interaction.message.delete();

	const user = await client.member.getMember(userId);

	const role = await client.role.getRole(BotRoles.MEMBER);

	await user.roles.set([role], 'Verification accepted.');

	await interaction.editReply({
		content: 'The user has been assigned the appropriate role.',
	});

	return await user.send({ content: 'Your verification has been accepted.' });
}
