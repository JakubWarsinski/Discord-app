import Database from 'better-sqlite3';

export class DatabaseManager {
	private readonly db: Database.Database;

	constructor(path: string) {
		this.db = new Database(path);

		this.db.pragma('journal_mode = WAL');
		this.db.pragma('foreign_keys = ON');
	}

	prepare(sql: string) {
		return this.db.prepare(sql);
	}

	exec(sql: string) {
		this.db.exec(sql);
	}

	close() {
		this.db.close();
	}
}

export const database = new DatabaseManager('./database.db');
