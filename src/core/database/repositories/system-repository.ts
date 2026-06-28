import { AppError } from '../../errors/app-error';
import { DatabaseManager } from '../database';
import { SystemMessage } from '../types/database';

export class SystemRepository {
	constructor(private readonly db: DatabaseManager) {}

	getMessageId(): SystemMessage | null {
		try {
			return (
				(this.db
					.prepare(
						`
                        SELECT id, message_id as messageId
                        FROM system_messages
                        WHERE id = ?
                        `,
					)
					.get(1) as SystemMessage | undefined) ?? null
			);
		} catch (error) {
			throw new AppError({
				message: 'Failed to fetch verification message.',
				scope: 'SystemRepository.getMessageId',
				cause: error,
			});
		}
	}

	updateMessageId(messageId: string): SystemMessage {
		try {
			this.db
				.prepare(
					`
                    INSERT INTO system_messages(id, message_id)
                    VALUES(1, ?)
                    ON CONFLICT(id)
                    DO UPDATE SET message_id = excluded.message_id
                    `,
				)
				.run(messageId);

			return this.getMessageId()!;
		} catch (error) {
			throw new AppError({
				message: 'Failed to update system message.',
				scope: 'SystemRepository.updateMessageId',
				cause: error,
			});
		}
	}
}
