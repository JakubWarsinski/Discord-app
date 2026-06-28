export const BotRoles = {
	PINK: 'pink',
	YELLOW: 'yellow',
	BLUE: 'blue',
	ORANGE: 'orange',
	PURPLE: 'purple',
	BROWN: 'brown',
	CYAN: 'cyan',
	ARTIST: 'artist',
	MEMBER: 'member',
} as const;

export type BotRole = (typeof BotRoles)[keyof typeof BotRoles];
