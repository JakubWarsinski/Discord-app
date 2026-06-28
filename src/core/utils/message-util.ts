import { Message } from 'discord.js';

export function shouldProcessMessage(message: Message): boolean {
	if (message.author.bot) return false;
	if (!message.inGuild()) return false;
	if (!message.content?.trim()) return false;

	return true;
}

export function isMessageUpdate(
	oldMessage: Message,
	newMessage: Message,
): boolean {
	return oldMessage !== newMessage;
}
