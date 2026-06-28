import { ButtonInteraction } from 'discord.js';
import { botIds } from '../../../core/config/ids';
import { verifyRejectModal } from '../modals/verify-reject';

export async function verifyModalRejectButton(interaction: ButtonInteraction) {
	const [action, userId] = interaction.customId.split(':');

	if (action !== botIds.buttons.verifyReject) return;

	const modal = verifyRejectModal(interaction, userId);

	return await interaction.showModal(modal);
}
