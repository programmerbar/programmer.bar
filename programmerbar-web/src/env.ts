import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_GITHUB_SHA: { public: true, static: true, schema: (value) => value ?? '' },
	PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY: {
		public: true,
		static: true,
		schema: (value) => value ?? ''
	},
	PUBLIC_VAPID_PUBLIC_KEY: { public: true, schema: (value) => value ?? '' },
	CLOUDFLARE_TURNSTILE_SITE_SECRET: { schema: (value) => value },
	SLACK_WEBHOOK_URL: { schema: (value) => value }
});
