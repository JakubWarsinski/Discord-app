import {
	ButtonInteraction,
	LabelBuilder,
	ModalBuilder,
	StringSelectMenuBuilder,
	StringSelectMenuOptionBuilder,
	TextInputBuilder,
	TextInputStyle,
} from 'discord.js';
import { botIds } from '../../../core/config/ids';

export const rejectReasons = {
	low_quality: {
		label: 'Low quality / too short answers',
		dm: 'Your application was too short or lacked sufficient detail.',
	},
	insufficient_information: {
		label: 'Insufficient information',
		dm: 'Your application did not provide enough information for us to evaluate it.',
	},
	not_english: {
		label: 'Application not written in English',
		dm: 'Your application was not written in English, which is required on this server.',
	},
	inappropriate_content: {
		label: 'Inappropriate or offensive content',
		dm: 'Your application contained inappropriate or offensive content.',
	},
	troll: {
		label: 'Troll / joke application',
		dm: 'Your application appeared unserious or troll-like.',
	},
	spam: {
		label: 'Spam or copy-paste content',
		dm: 'Your application contained spam or copied content.',
	},
	other: {
		label: 'Other',
		dm: 'Select this if you want to provide your own reason.',
	},
} as const;

export function verifyRejectModal(
	interaction: ButtonInteraction,
	userId: string,
) {
	const modal = new ModalBuilder()
		.setCustomId(
			`${botIds.modals.verifyReject}:${userId}:${interaction.message.id}`,
		)
		.setTitle('Deny Verification');

	const options = Object.entries(rejectReasons).map(([value, { label, dm }]) =>
		new StringSelectMenuOptionBuilder()
			.setLabel(label)
			.setValue(value)
			.setDescription(dm),
	);

	const select = new StringSelectMenuBuilder()
		.setCustomId('select')
		.setPlaceholder(`Select reason for deny.`)
		.setMaxValues(1)
		.setRequired(true)
		.setOptions(options);

	const selectLabel = new LabelBuilder()
		.setLabel('Deny Reason')
		.setDescription(`The reason why you are denying the user.`)
		.setStringSelectMenuComponent(select);

	const other = new TextInputBuilder()
		.setCustomId('reason')
		.setStyle(TextInputStyle.Paragraph)
		.setRequired(false)
		.setPlaceholder('reason...')
		.setMinLength(10)
		.setMaxLength(400);

	const otherLabel = new LabelBuilder()
		.setLabel('Other reason')
		.setDescription(`Other reason that don't fit the suggested options.`)
		.setTextInputComponent(other);

	modal.addLabelComponents(selectLabel);
	modal.addLabelComponents(otherLabel);

	return modal;
}
