import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
	const response = await fetch('/api/posts');
	const posts = await response.json();
	
	// Get the latest 3 posts
	const recentPosts = posts.slice(0, 3);
	
	return {
		recentPosts
	};
};

