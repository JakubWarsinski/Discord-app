import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export const botConfig = {
	SERVER: {
		GUILD_ID: process.env.GUILD_ID ?? '',
		CLIENT_ID: process.env.CLIENT_ID ?? '',
		BOT_TOKEN: process.env.BOT_TOKEN ?? '',
	},
	CHANNELS: {
		galleries: process.env.CHANNEL_GALLERIES_ID ?? '',
		verification: process.env.CHANNEL_VERIFICATION_ID ?? '',
		member_joined: process.env.CHANNEL_MEMBER_JOINED_ID ?? '',
		member_leaved: process.env.CHANNEL_MEMBER_LEAVED_ID ?? '',
		message_created: process.env.CHANNEL_MESSAGES_CREATED_ID ?? '',
		message_edited: process.env.CHANNEL_MESSAGES_EDITED_ID ?? '',
		message_deleted: process.env.CHANNEL_MESSAGES_DELETED_ID ?? '',
		verification_logs: process.env.CHANNEL_VERIFICATION_LOGS_ID ?? '',
	},
	ROLES: {
		pink: process.env.ROLE_PINK_ID ?? '',
		yellow: process.env.ROLE_YELLOW_ID ?? '',
		blue: process.env.ROLE_BLUE_ID ?? '',
		orange: process.env.ROLE_ORANGE_ID ?? '',
		purple: process.env.ROLE_PURPLE_ID ?? '',
		brown: process.env.ROLE_BROWN_ID ?? '',
		cyan: process.env.ROLE_CYAN_ID ?? '',
		artist: process.env.ROLE_ARTIST_ID ?? '',
		member: process.env.ROLE_MEMBER_ID ?? '',
	},
} as const;
