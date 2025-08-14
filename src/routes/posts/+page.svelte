<script lang="ts">
	import type { PageData } from './$types';
	
	let { data }: { data: PageData } = $props();
	
	const posts = $derived(data.posts);
</script>

<svelte:head>
	<title>Posts - Jeremie Feron</title>
</svelte:head>

<h1>Blog Posts</h1>

<div class="posts-list">
	{#each posts as post}
		<article class="post-preview">
			<h2 class="post-title"><a href="/posts/{post.slug}">{post.meta.title}</a></h2>
			<time class="post-date">{new Date(post.meta.date).toLocaleDateString('en-US', { 
				year: 'numeric', 
				month: 'long', 
				day: 'numeric' 
			})}</time>
			{#if post.meta.excerpt}
				<p class="post-excerpt">{post.meta.excerpt}</p>
			{/if}
		</article>
	{:else}
		<p>No posts yet. Check back soon!</p>
	{/each}
</div>

<style>
	.posts-list {
		max-width: 700px;
		margin: 0 auto;
	}
	
	.post-title {
		font-size: 1.6rem;
	}
	
	.post-preview {
		margin-bottom: 2.5rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--base2);
	}
	
	.post-preview:last-child {
		border-bottom: none;
	}
	
	.post-preview h2 {
		margin-top: 0;
		margin-bottom: 0.5rem;
	}
	
	.post-preview h2 a {
		color: var(--base02);
		text-decoration: none;
	}
	
	.post-preview h2 a:hover {
		color: var(--blue);
		text-decoration: underline;
	}
	
	.post-date {
		color: var(--base1);
		font-size: 0.9rem;
		font-style: italic;
	}
	
	.post-excerpt {
		margin-top: 1rem;
		color: var(--base01);
		line-height: 1.5;
	}
</style>
