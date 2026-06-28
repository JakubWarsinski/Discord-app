export interface SystemMessage {
	id: number;
	messageId: string;
}

export interface Verification {
	id: number;
	userId: string;
	messageId: string | null;
}
