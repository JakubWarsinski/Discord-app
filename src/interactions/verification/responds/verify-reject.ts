import { botIds } from '../../../core/config/ids';
import { rejectReasons } from '../modals/verify-reject';
import { AppError } from '../../../core/errors/app-error';
import { BotClient } from '../../../app/client/bot-client';
import { MessageFlags, ModalSubmitInteraction } from 'discord.js';
import { BotChannels } from '../../../shared/types/channel.type';

type RejectReasonsKeys = keyof typeof rejectReasons;

export async function verifyRejectForm(
	client: BotClient,
	interaction: ModalSubmitInteraction,
) {
	const [action, userId, messageId] = interaction.customId.split(':');

	if (action !== botIds.modals.verifyReject) return;

	await interaction.deferReply({ flags: MessageFlags.Ephemeral });

	const reason = interaction.fields.getTextInputValue('reason');

	const selectRaw = interaction.fields.getStringSelectValues('select')?.[0];

	if (!selectRaw || !(selectRaw in rejectReasons)) {
		throw new AppError({ message: 'Invalid reject reason selected.' });
	}

	const select = selectRaw as RejectReasonsKeys;

	const message = select === 'other' ? reason : rejectReasons[select].dm;

	if (!message.trim()) {
		throw new AppError({
			message: 'The reason for rejection cannot be empty.',
		});
	}

	await client.verify.deleteUserById(userId);

	await client.message.deleteMessage(BotChannels.VERIFICATION_LOGS, messageId);

	const user = await client.member.getMember(userId);

	await interaction.editReply({ content: 'The user form has been rejected.' });

	return await user.send({
		content: `Your verification has been denied.\n\n**Reason**: ${message}`,
	});
}
