import { DatabaseManager } from '../database';
import { Verification } from '../types/database';
import { AppError } from '../../errors/app-error';

export class VerificationRepository {
	constructor(private readonly db: DatabaseManager) {}

	getUserById(userId: string): Verification | null {
		try {
			return (
				(this.db
					.prepare(
						`
                        SELECT
                            id,
                            user_id AS userId,
                            message_id AS messageId
                        FROM verifications
                        WHERE user_id = ?
                        `,
					)
					.get(userId) as Verification | undefined) ?? null
			);
		} catch (error) {
			throw new AppError({
				message: `Failed to fetch verification by userId: ${userId}.`,
				scope: 'VerificationRepository.getUserById',
				cause: error,
			});
		}
	}

	createUserById(userId: string): Verification {
		try {
			this.db
				.prepare(
					`
                    INSERT INTO verifications(user_id)
                    VALUES(?)
                    `,
				)
				.run(userId);

			return this.getUserById(userId)!;
		} catch (error) {
			throw new AppError({
				message: `Failed to create verification for user: ${userId}.`,
				scope: 'VerificationRepository.createUserById',
				cause: error,
			});
		}
	}

	deleteUserById(userId: string): Verification {
		try {
			const verification = this.getUserById(userId);

			if (!verification) {
				throw new Error('Verification not found.');
			}

			this.db
				.prepare(
					`
                    DELETE FROM verifications
                    WHERE user_id = ?
                    `,
				)
				.run(userId);

			return verification;
		} catch (error) {
			throw new AppError({
				message: `Failed to delete verification for user: ${userId}.`,
				scope: 'VerificationRepository.deleteUserById',
				cause: error,
			});
		}
	}
}
