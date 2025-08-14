# Jeremie Feron's Personal Blog

A simple and elegant personal blog built with SvelteKit, featuring:

- **Solarized Light Theme**: Clean, readable design with carefully chosen colors
- **Markdown Posts**: Write posts in Markdown format in the `src/posts/` directory
- **Responsive Design**: Works great on desktop and mobile devices
- **TypeScript Support**: Full type safety throughout the application

## Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Start the development server:**
   ```bash
   pnpm run dev
   ```

3. **Open your browser to:**
   ```
   http://localhost:5173
   ```

## Adding New Posts

1. Create a new `.md` file in the `src/posts/` directory
2. Add frontmatter with title, date, and excerpt:
   ```markdown
   ---
   title: "Your Post Title"
   date: "2024-01-01"
   excerpt: "A brief description of your post"
   ---
   
   # Your Post Title
   
   Your post content here...
   ```

3. The post will automatically appear on the posts page

## Project Structure

```
src/
├── posts/           # Markdown blog posts
├── routes/          # SvelteKit routes
│   ├── +layout.svelte    # Global layout with Solarized theme
│   ├── +page.svelte      # Homepage with about section
│   ├── posts/
│   │   ├── +page.svelte       # Posts listing page
│   │   ├── +page.ts           # Posts data loading
│   │   └── [slug]/
│   │       ├── +page.svelte   # Individual post page
│   │       └── +page.ts       # Post data loading
│   └── api/
│       └── posts/
│           └── +server.ts     # Posts API endpoint
└── lib/             # Shared components and utilities
```

## Building for Production

```bash
pnpm run build
```

## Technologies Used

- **SvelteKit**: Meta-framework for building web applications
- **TypeScript**: Type-safe JavaScript
- **mdsvex**: Markdown processor for Svelte
- **Solarized Light**: Color scheme for excellent readability

---

Built with ❤️ using SvelteKit