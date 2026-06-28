import { ButtonInteraction } from 'discord.js';
import { botIds } from '../../../core/config/ids';
import { verifyModal } from '../modals/verify-form';
import { AppError } from '../../../core/errors/app-error';
import { BotClient } from '../../../app/client/bot-client';

export async function verifyModalButton(
	client: BotClient,
	interaction: ButtonInteraction,
) {
	if (interaction.customId !== botIds.buttons.verify) return;

	const isUserExists = await client.verify.getUserById(interaction.user.id);

	if (isUserExists) {
		throw new AppError({
			message: 'You have already sent the form for review.',
		});
	}

	const modal = verifyModal();

	return await interaction.showModal(modal);
}
