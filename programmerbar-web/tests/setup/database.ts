import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { migrate } from 'drizzle-orm/d1/migrator';
import { getPlatformProxy } from 'wrangler';
import { createDatabase } from '../../src/lib/server/db/drizzle';
import { events, sessions, shifts, users, userShifts } from '../../src/lib/server/db/schemas';

// Setup a temporary database for end-to-end tests.
//
// Return a cleanup function to remove the database after tests are done.
export default async function setupDatabase() {
	const directory = process.env.PLAYWRIGHT_DATABASE_DIRECTORY;
	if (!directory) throw new Error('Playwright database directory is not configured');

	try {
		const platform = await getPlatformProxy<{ DB: Parameters<typeof createDatabase>[0] }>({
			persist: { path: join(directory, 'v3') },
			remoteBindings: false
		});
		try {
			const db = createDatabase(platform.env.DB);
			await migrate(db, { migrationsFolder: './migrations' });
			await db.insert(users).values({
				id: 'portal-test-user',
				name: 'Portal Test User',
				email: 'portal-test@example.com',
				canRefer: false
			});
			await db.insert(sessions).values({
				id: 'portal-test-session',
				userId: 'portal-test-user',
				expiresAt: Math.floor(Date.now() / 1000) + 86400
			});
			const startAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
			await db.insert(events).values({ id: 'portal-test-event', name: 'Testvakt', date: startAt });
			await db.insert(shifts).values({
				id: 'portal-test-shift',
				eventId: 'portal-test-event',
				startAt,
				endAt: new Date(startAt.getTime() + 3 * 60 * 60 * 1000)
			});
			await db.insert(userShifts).values({
				userId: 'portal-test-user',
				shiftId: 'portal-test-shift'
			});
		} finally {
			await platform.dispose();
		}
	} catch (error) {
		rmSync(directory, { recursive: true, force: true });
		throw error;
	}

	return () => rmSync(directory, { recursive: true, force: true });
}
