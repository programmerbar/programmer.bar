import { COOKIE_NAME_FEIDE_OAUTH_STATE } from '#lib/constants.ts';
import { generateState } from 'arctic';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ locals, cookies }) => {
	const state = generateState();
	const url = locals.feideProvider.createAuthorizationURL(state);

	cookies.set(COOKIE_NAME_FEIDE_OAUTH_STATE, state, {
		path: '/',
		maxAge: 60 * 10
	});

	return new Response(null, {
		status: 302,
		headers: {
			location: url.toString()
		}
	});
};
