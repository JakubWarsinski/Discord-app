import {
	ModalBuilder,
	TextInputBuilder,
	TextInputStyle,
	LabelBuilder,
} from 'discord.js';
import { botIds } from '../../../core/config/ids';

export function verifyModal() {
	const modal = new ModalBuilder()
		.setCustomId(botIds.modals.verify)
		.setTitle('Server verification form');

	const ageInput = new TextInputBuilder()
		.setCustomId('age')
		.setStyle(TextInputStyle.Short)
		.setRequired(true)
		.setMinLength(2)
		.setMaxLength(3)
		.setPlaceholder('18+');

	const ageLabel = new LabelBuilder()
		.setLabel('Age')
		.setDescription('Enter your age')
		.setTextInputComponent(ageInput);

	const howFoundInput = new TextInputBuilder()
		.setCustomId('howFound')
		.setStyle(TextInputStyle.Paragraph)
		.setRequired(true)
		.setMaxLength(400)
		.setMinLength(10)
		.setPlaceholder('I found this server on ...');

	const howFoundLabel = new LabelBuilder()
		.setLabel('Discovery')
		.setDescription('Where did you find this server? (english only!)')
		.setTextInputComponent(howFoundInput);

	const reasonInput = new TextInputBuilder()
		.setCustomId('reason')
		.setStyle(TextInputStyle.Paragraph)
		.setRequired(true)
		.setMaxLength(400)
		.setMinLength(10)
		.setPlaceholder('I want to join this server because ...');

	const reasonLabel = new LabelBuilder()
		.setLabel('Reason')
		.setDescription('Why do you want to join? (english only!)')
		.setTextInputComponent(reasonInput);

	const aggrementInput = new TextInputBuilder()
		.setCustomId('aggrement')
		.setStyle(TextInputStyle.Short)
		.setRequired(true)
		.setMinLength(51)
		.setMaxLength(51);

	const aggrementLabel = new LabelBuilder()
		.setLabel('Agreement')
		.setDescription(
			'Type: "I accept the server rules and confirm I am an adult"',
		)
		.setTextInputComponent(aggrementInput);

	modal.addLabelComponents(ageLabel);
	modal.addLabelComponents(reasonLabel);
	modal.addLabelComponents(howFoundLabel);
	modal.addLabelComponents(aggrementLabel);

	return modal;
}
