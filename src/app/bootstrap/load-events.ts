import { BotClient } from '../client/bot-client';
import { ready } from '../../events/client/ready';
import { logger } from '../../core/logger/logger';
import { eventWrapper } from '../wrappers/event-wrapper';
import { memberJoined } from '../../events/member/member-joined';
import { memberLeaved } from '../../events/member/member-leaved';
import { messageEdit } from '../../events/message/message-update';
import { messageCreate } from '../../events/message/message-create';
import { messageDelete } from '../../events/message/message-delete';
import { interactionCreate } from '../../events/interactions/interaction-create';

export async function loadEvents(client: BotClient) {
	logger.info('loadEvents', 'Initializing event system...');

	const events = [
		ready,
		memberJoined,
		memberLeaved,
		messageCreate,
		messageDelete,
		messageEdit,
		interactionCreate,
	];

	try {
		for (const event of events) {
			if (event.once) {
				client.once(event.name, eventWrapper(event, client));
			} else {
				client.on(event.name, eventWrapper(event, client));
			}
		}

		logger.success('loadEvents', 'Event system initialized successfully.');
	} catch (error) {
		logger.error('loadEvents', 'Event system initialization failed.', error);

		throw error;
	}
}
