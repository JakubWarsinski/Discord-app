import { botIds } from '../../core/config/ids';
import { BotClient } from '../client/bot-client';
import { logger } from '../../core/logger/logger';
import { BotChannels } from '../../shared/types/channel.type';
import { botEmbedBuilder } from '../../shared/builders/embed-builder';
import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';

export async function setUpVerification(client: BotClient) {
	logger.info(
		'setUpVerification',
		'Initializing verification button system...',
	);

	const storedMessage = await client.system.getMessageId();

	if (storedMessage) {
		try {
			const existingMessage = await client.message.getMessage(
				BotChannels.VERIFICATION,
				storedMessage.messageId,
			);

			if (existingMessage) {
				return logger.success(
					'setUpVerification',
					'Verification button already exists.',
				);
			}
		} catch {
			logger.warn(
				'setUpVerification',
				'Stored verification message does not exist anymore. Recreating...',
			);
		}
	}

	const button = new ButtonBuilder()
		.setCustomId(botIds.buttons.verify)
		.setLabel('Verify yourself')
		.setEmoji('📃')
		.setStyle(ButtonStyle.Primary);

	const row = new ActionRowBuilder<ButtonBuilder>().addComponents(button);

	const embed = botEmbedBuilder.createVerificationMessage();

	const message = await client.channel.sendMessage(BotChannels.VERIFICATION, {
		embeds: [embed],
		components: [row],
	});

	await client.system.updateMessageId(message.id);

	logger.success(
		'setUpVerification',
		`Successfully created verification button.`,
	);
}
