import { expect, test } from '@playwright/test';

test.describe('Portal access', () => {
	for (const path of ['/portal', '/portal/profil', '/portal/arrangementer', '/portal/admin']) {
		test(`${path} requires a login`, async ({ page }) => {
			await page.goto(path);
			await expect(page).toHaveURL(/\/logg-inn\/?$/);
		});
	}
});

test.describe('Authenticated portal', () => {
	test.beforeEach(async ({ context, baseURL }) => {
		await context.addCookies([
			{ name: 'auth_session', value: 'portal-test-session', url: baseURL! }
		]);
	});

	test('dashboard shows statistics and upcoming shifts', async ({ page }) => {
		await page.goto('/portal');
		await expect(page.getByRole('heading', { name: 'Portal Hjem' })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Mine statistikker' })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Kommende vakter' })).toBeVisible();
	});

	test('shows an assigned upcoming shift', async ({ page }) => {
		await page.goto('/portal');
		const shift = page.getByRole('link', { name: /Testvakt/ });
		await expect(shift).toBeVisible();
		await expect(shift).toHaveAttribute('href', '/portal/arrangementer/portal-test-event');
		await expect(shift.getByText('Påmeldt')).toBeVisible();
	});

	test('profile and edit page are accessible', async ({ page }) => {
		await page.goto('/portal/profil');
		await expect(page.getByRole('heading', { name: 'Brukerinformasjon' })).toBeVisible();
		await page.getByRole('link', { name: 'Rediger profil' }).click();
		await expect(page).toHaveURL(/\/portal\/profil\/rediger\/?$/);
		await expect(page.locator('form').first()).toBeVisible();
	});
});
