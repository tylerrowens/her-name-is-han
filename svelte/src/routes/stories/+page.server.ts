import type { PageServerLoad } from './$types';
import { BLOG_OVERVIEW_QUERY, STORIES_PAGE_QUERY } from '$lib/sanity/queries';

export const load: PageServerLoad = async ({ locals }) => {
	const [blogPosts, storiesPage] = await Promise.all([
		locals.sanity.client.fetch(BLOG_OVERVIEW_QUERY),
		locals.sanity.client.fetch(STORIES_PAGE_QUERY)
	]);

	const gridItems = [
		...blogPosts.map((post) => ({
			kind: 'blog' as const,
			key: post._id,
			publishedDate: post.publishedDate,
			categories: post.categories,
			post
		})),
		...(storiesPage?.playlistCards ?? []).map((playlist) => ({
			kind: 'playlist' as const,
			key: `playlist-${playlist._key}`,
			publishedDate: playlist.publishedDate,
			categories: ['playlist'],
			playlist
		}))
	].sort((a, b) => (b.publishedDate ?? '').localeCompare(a.publishedDate ?? ''));

	return { blogPosts, storiesPage, gridItems };
};
