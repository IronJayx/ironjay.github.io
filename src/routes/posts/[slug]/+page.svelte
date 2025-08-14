<script lang="ts">
	import type { PageData } from './$types';
	
	let { data }: { data: PageData } = $props();
	
	const Component = $derived(data.content);
</script>

<svelte:head>
	<title>{data.meta?.title || 'Post'} - Jeremie Feron</title>
	{#if data.meta?.description}
		<meta name="description" content={data.meta.description} />
	{/if}
</svelte:head>

<article class="post">
	{#if data.meta?.title}
		<h1>{data.meta.title}</h1>
	{/if}
	
	{#if data.meta?.date}
		<time class="post-date">
			{new Date(data.meta.date).toLocaleDateString('en-US', { 
				year: 'numeric', 
				month: 'long', 
				day: 'numeric' 
			})}
		</time>
	{/if}
	
	<div class="post-content">
		<Component />
	</div>
</article>

<nav class="post-nav">
	<a href="/posts">← Back to posts</a>
</nav>

<style>
	.post {
		max-width: 700px;
		margin: 0 auto;
		text-align: left;
	}
	
	.post h1 {
		text-align: center;
		margin-bottom: 0.5rem;
	}
	
	.post-date {
		display: block;
		text-align: center;
		color: var(--base1);
		font-size: 0.9rem;
		font-style: italic;
		margin-bottom: 2rem;
	}
	
	.post-content {
		margin-top: 2rem;
	}
	
	.post-nav {
		max-width: 700px;
		margin: 3rem auto 0;
		padding-top: 2rem;
		border-top: 1px solid var(--base2);
		text-align: center;
	}
	
	.post-nav a {
		color: var(--blue);
		text-decoration: none;
		font-weight: 500;
	}
	
	.post-nav a:hover {
		text-decoration: underline;
	}
</style>
