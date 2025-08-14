import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';

export const load: PageLoad = async ({ params }) => {
	try {
		// Use import.meta.glob to get all posts at build time  
		const modules = import.meta.glob('/src/posts/*.md');
		const path = `/src/posts/${params.slug}.md`;
		
		if (path in modules) {
			const post = await modules[path]() as any;
			return {
				content: post.default,
				meta: post.metadata
			};
		} else {
			throw error(404, `Post not found`);
		}
	} catch (e) {
		throw error(404, `Post not found`);
	}
};
