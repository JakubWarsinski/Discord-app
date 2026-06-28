import {
	ActionRowBuilder,
	ButtonBuilder,
	ButtonStyle,
	MessageFlags,
	ModalSubmitInteraction,
} from 'discord.js';
import { botIds } from '../../../core/config/ids';
import { AppError } from '../../../core/errors/app-error';
import { BotClient } from '../../../app/client/bot-client';
import { BotChannels } from '../../../shared/types/channel.type';
import { normalizeText } from '../../../core/utils/normalize-text';
import { botEmbedBuilder } from '../../../shared/builders/embed-builder';

export async function verifyMessageForm(
	client: BotClient,
	interaction: ModalSubmitInteraction,
) {
	if (interaction.customId !== botIds.modals.verify) return;

	await interaction.deferReply({ flags: MessageFlags.Ephemeral });

	const age = interaction.fields.getTextInputValue('age');
	const howFound = interaction.fields.getTextInputValue('howFound');
	const reason = interaction.fields.getTextInputValue('reason');
	const aggrement = interaction.fields.getTextInputValue('aggrement');

	const ageNumber = Number(age);

	if (!Number.isInteger(ageNumber))
		throw new AppError({ message: 'Age must be a number.' });

	if (ageNumber < 18) throw new AppError({ message: 'You must be 18+.' });

	if (normalizeText(aggrement) !== 'iaccepttheserverrulesandconfirmiamanadult')
		throw new AppError({
			message:
				'You must accept rules correctly (make sure you write it exacly and in english).',
		});

	const user = interaction.user;

	const embed = botEmbedBuilder.createVerifyRespond(
		user,
		age,
		reason,
		howFound,
	);

	const acceptButton = new ButtonBuilder()
		.setCustomId(`${botIds.buttons.verifyAccept}:${user.id}`)
		.setLabel('Accept')
		.setEmoji('👍')
		.setStyle(ButtonStyle.Success);

	const denyButton = new ButtonBuilder()
		.setCustomId(`${botIds.buttons.verifyReject}:${user.id}`)
		.setLabel('Reject')
		.setEmoji('👎')
		.setStyle(ButtonStyle.Danger);

	const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
		acceptButton,
		denyButton,
	);

	await client.channel.sendMessage(BotChannels.VERIFICATION_LOGS, {
		embeds: [embed],
		components: [row],
	});

	await client.verify.createUserById(user.id);

	return await interaction.editReply({
		content: 'Your form was sent for verification.',
	});
}
