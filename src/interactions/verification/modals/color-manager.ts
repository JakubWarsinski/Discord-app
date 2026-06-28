import {
	ModalBuilder,
	StringSelectMenuBuilder,
	StringSelectMenuOptionBuilder,
	LabelBuilder,
	GuildMember,
} from 'discord.js';
import { botIds } from '../../../core/config/ids';

const roles = [
	{ label: 'None', value: 'none', emoji: '✖️' },
	{ label: 'Pink', value: 'pink', emoji: '🩷' },
	{ label: 'Yellow', value: 'yellow', emoji: '💛' },
	{ label: 'Blue', value: 'blue', emoji: '💙' },
	{ label: 'Orange', value: 'orange', emoji: '🧡' },
	{ label: 'Purple', value: 'purple', emoji: '💜' },
	{ label: 'Brown', value: 'brown', emoji: '🤎' },
	{ label: 'Cyan', value: 'cyan', emoji: '🩵' },
] as const;

export function getColorModal(user: GuildMember) {
	const modal = new ModalBuilder()
		.setCustomId(`${botIds.modals.color}:${user.id}`)
		.setTitle('Choose color');

	const options = roles.map(({ label, value, emoji }) => {
		const isSelected =
			label !== 'None' && user.roles.cache.some((role) => role.name === label);

		return new StringSelectMenuOptionBuilder()
			.setLabel(label)
			.setValue(value)
			.setEmoji(emoji)
			.setDefault(isSelected);
	});

	const select = new StringSelectMenuBuilder()
		.setCustomId('select')
		.setPlaceholder(`Select color...`)
		.setMaxValues(1)
		.setRequired(true)
		.setOptions(options);

	const selectLabel = new LabelBuilder()
		.setLabel('Select color:')
		.setDescription(
			`Choose the color in which your nickname and text will be displayed.`,
		)
		.setStringSelectMenuComponent(select);

	modal.addLabelComponents(selectLabel);

	return modal;
}
