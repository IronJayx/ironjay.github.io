<script lang="ts">
	import type { PageData } from './$types';
	
	let { data }: { data: PageData } = $props();
</script>

<div class="about-section">
	<p>
		Hi there — I've been working in AI for the past 3 years and I'm currently digging into RLVR and synthetic datasets. 
	</p>
	
	<p>
		I share stuff on what excites me about the space and where I think this whole thing is going. 
	</p>
	
	<p>
		Feel free to reach out to me on twitter 
		<a
			href="https://x.com/JulienBlanchon"
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Twitter">@jayyiron</a
		> if you want to connect.
	</p>
</div>

<div class="recent-posts">
	<h2>Recent Posts</h2>
	{#if data.recentPosts && data.recentPosts.length > 0}
		<ul class="posts-list">
			{#each data.recentPosts as post}
				<li>
					<a href="/posts/{post.slug}">{post.meta.title}</a>
					<span class="post-date">{new Date(post.meta.date).toLocaleDateString('en-US', { 
						year: 'numeric', 
						month: 'short', 
						day: 'numeric' 
					})}</span>
				</li>
			{/each}
		</ul>
	{/if}
	<p class="view-all"><a href="/posts">View all posts →</a></p>
</div>

<style>
	.about-section p {
		font-size: 1.1rem;
		margin-bottom: 1.5rem;
		text-align: start;
	}
	
	.recent-posts {
		margin-top: 3rem;
		padding-top: 2rem;
		border-top: 1px solid var(--base2);
		text-align: start;
	}
	
	.recent-posts h2 {
		margin-bottom: 1rem;
	}
	
	.posts-list {
		list-style: none;
		padding: 0;
		margin: 0 0 1.5rem 0;
	}
	
	.posts-list li {
		margin-bottom: 0.8rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	
	.posts-list a {
		color: var(--base02);
		text-decoration: none;
		font-size: 1.1rem;
		font-weight: 500;
		transition: color 0.2s ease;
		flex: 1;
	}
	
	.posts-list a:hover {
		color: var(--blue);
		text-decoration: underline;
	}
	
	.post-date {
		color: var(--base1);
		font-size: 0.9rem;
		margin-left: 1rem;
		white-space: nowrap;
	}
	
	.view-all {
		margin-top: 1rem;
		font-size: 0.95rem;
	}
</style>
