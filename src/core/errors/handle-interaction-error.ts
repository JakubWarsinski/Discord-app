import { logger } from '../logger/logger';
import { Interaction, MessageFlags } from 'discord.js';

export async function handleInteractionError(
	interaction: Interaction,
	error: unknown,
): Promise<void> {
	if (!interaction?.isRepliable?.()) return;

	let message = 'Error unknown.';

	if (error instanceof Error) {
		message = error.message;
	}

	try {
		if (interaction.replied) {
			await interaction.followUp({
				content: message,
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		if (interaction.deferred) {
			await interaction.editReply({ content: message });
			return;
		}

		await interaction.reply({
			content: message,
			flags: MessageFlags.Ephemeral,
		});
		return;
	} catch (err) {
		logger.error(
			'InteractionError',
			'Failed to respond to interaction error',
			err,
		);
	}
}
