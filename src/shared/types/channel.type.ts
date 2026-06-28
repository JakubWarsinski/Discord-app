export const BotChannels = {
	GALLERIES: 'galleries',
	VERIFICATION: 'verification',
	MEMBER_JOINED: 'member_joined',
	MEMBER_LEAVED: 'member_leaved',
	MESSAGES_CREATED: 'message_created',
	MESSAGES_EDITED: 'message_edited',
	MESSAGES_DELETED: 'message_deleted',
	VERIFICATION_LOGS: 'verification_logs',
} as const;

export type BotChannel = (typeof BotChannels)[keyof typeof BotChannels];
