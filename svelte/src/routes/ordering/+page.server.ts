import type { PageServerLoad } from './$types';
import { SITE_POLICIES_QUERY } from '$lib/sanity/queries';

export const load: PageServerLoad = async ({ locals }) => {
	const policies = await locals.sanity.client.fetch(SITE_POLICIES_QUERY);

	return {
		shippingText: policies?.shippingText,
		shippingUpdated: policies?.shippingUpdated
	};
};
