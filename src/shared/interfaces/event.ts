import { BotClient } from '../../app/client/bot-client';

export interface BotEvent {
	name: string;
	once?: boolean;
	execute: (client: BotClient, ...args: any[]) => Promise<void> | void;
}
