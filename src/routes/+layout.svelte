<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Jeremie Feron - Personal Blog</title>
	<meta name="description" content="Personal blog of Jeremie Feron" />
</svelte:head>

<div class="app">
	<header>
		<nav>
			<a href="/" class="home-link">Jeremie Feron</a>
			<a href="/posts">Posts</a>
		</nav>
	</header>
	
	<main>
		{@render children?.()}
	</main>
	
	<footer>
		<p>&copy; 2024 Jeremie Feron</p>
	</footer>
</div>

<style>
	:global(html) {
		/* Solarized Light theme colors */
		--base03: #002b36;
		--base02: #073642;
		--base01: #586e75;
		--base00: #657b83;
		--base0: #839496;
		--base1: #93a1a1;
		--base2: #eee8d5;
		--base3: #fdf6e3;
		--yellow: #b58900;
		--orange: #cb4b16;
		--red: #dc322f;
		--magenta: #d33682;
		--violet: #6c71c4;
		--blue: #268bd2;
		--cyan: #2aa198;
		--green: #859900;
	}

	:global(body) {
		font-family: 'Georgia', 'Times New Roman', serif;
		line-height: 1.6;
		color: var(--base00);
		background-color: var(--base3);
		margin: 0;
		padding: 0;
	}

	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		max-width: 600px;
		margin: 0 auto;
		padding: 0 20px;
	}

	header {
		border-bottom: 1px solid var(--base2);
		padding: 1rem 0;
		margin-bottom: 2rem;
	}

	nav {
		display: flex;
		gap: 2rem;
		align-items: center;
	}

	nav a {
		text-decoration: none;
		color: var(--base01);
		font-weight: 500;
		transition: color 0.2s ease;
	}

	nav a:hover {
		color: var(--blue);
	}

	.home-link {
		font-size: 1.2rem;
		font-weight: 600;
		color: var(--base02) !important;
	}

	main {
		flex: 1;
	}

	footer {
		border-top: 1px solid var(--base2);
		padding: 1rem 0;
		margin-top: 2rem;
		text-align: center;
		color: var(--base1);
		font-size: 0.9rem;
	}

	:global(h1, h2, h3, h4, h5, h6) {
		color: var(--base02);
		margin-top: 2rem;
		margin-bottom: 1rem;
	}

	:global(h1) {
		font-size: 2.5rem;
		margin-bottom: 1.5rem;
	}

	:global(h2) {
		font-size: 2rem;
	}

	:global(h3) {
		font-size: 1.5rem;
	}

	:global(a) {
		color: var(--blue);
		text-decoration: none;
	}

	:global(a:hover) {
		text-decoration: underline;
	}

	:global(p) {
		margin-bottom: 1rem;
		max-width: 65ch;
		margin-left: auto;
		margin-right: auto;
		text-align: left;
	}

	:global(blockquote) {
		border-left: 4px solid var(--blue);
		margin: 1.5rem 0;
		padding-left: 1rem;
		color: var(--base01);
		max-width: 65ch;
		margin-left: auto;
		margin-right: auto;
		text-align: left;
	}

	:global(code) {
		background-color: var(--base2);
		padding: 0.2rem 0.4rem;
		border-radius: 3px;
		font-family: 'Monaco', 'Menlo', monospace;
		font-size: 0.9rem;
	}

	:global(pre) {
		background-color: var(--base2);
		padding: 1rem;
		border-radius: 5px;
		overflow-x: auto;
		margin: 1.5rem auto;
		max-width: 65ch;
		text-align: left;
	}

	:global(pre code) {
		background: none;
		padding: 0;
	}

	:global(ul, ol) {
		max-width: 65ch;
		margin-left: auto;
		margin-right: auto;
		text-align: left;
		padding-left: 2rem;
	}

	:global(li) {
		margin-bottom: 0.5rem;
	}
</style>
