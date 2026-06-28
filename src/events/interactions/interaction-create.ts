import { Events, Interaction } from 'discord.js';
import { BotClient } from '../../app/client/bot-client';
import { BotEvent } from '../../shared/interfaces/event';
import { handleInteractionError } from '../../core/errors/handle-interaction-error';
import { getColorForm } from '../../interactions/verification/responds/color-manager';
import { verifyModalButton } from '../../interactions/verification/buttons/verify-form';
import { verifyMessageForm } from '../../interactions/verification/responds/verify-form';
import { verifyRejectForm } from '../../interactions/verification/responds/verify-reject';
import { verifyModalAcceptButton } from '../../interactions/verification/buttons/verify-accept';
import { verifyModalRejectButton } from '../../interactions/verification/buttons/verify-reject';

export const interactionCreate: BotEvent = {
	name: Events.InteractionCreate,

	async execute(client: BotClient, interaction: Interaction) {
		try {
			if (interaction.isButton()) {
				await verifyModalButton(client, interaction);
				await verifyModalAcceptButton(client, interaction);
				await verifyModalRejectButton(interaction);
			}

			if (interaction.isModalSubmit()) {
				await verifyMessageForm(client, interaction);
				await verifyRejectForm(client, interaction);
				await getColorForm(client, interaction);
			}

			if (interaction.isChatInputCommand()) {
				const command = client.getCommand(interaction.commandName);
				await command.execute(client, interaction);
			}

			return;
		} catch (error) {
			await handleInteractionError(interaction, error);
		}
	},
};
