# Interview Bank

Private, file-based interview question bank. Markdown in, filterable reading UI out.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:4321.

## Add a new question

1. Create a new file under `src/content/questions/`, e.g. `system-design-url-shortener.md`
2. Use the `newq` snippet in VS Code (type `newq`, press Tab) or copy the frontmatter from an existing file:
   ```markdown
   ---
   title: Your question
   category: React
   type: technical
   difficulty: medium
   tags: [hooks, performance]
   ---

   Answer body in markdown...
   ```
3. Save. The dev server hot-reloads; the question appears on the home page.

Invalid frontmatter (unknown `difficulty`, missing `title`, etc.) fails the build with a pointer to the file.

## Build

```bash
npm run build      # outputs static site to dist/
npm run preview    # serve the built site locally
```

## Deploy to Vercel

1. Push the repo to GitHub (keep it private)
2. Import the repo on Vercel — it auto-detects Astro
3. Adding a question then becomes: commit + push → Vercel rebuilds

To keep the site private, use Vercel's built-in password protection (Pro plan) or add a middleware check.

## Filters

The home page filters by **Category**, **Type** (technical / behavioural / other), **Difficulty** (easy / medium / hard), and **Tags**. Active filters are mirrored in the URL so any filtered view is shareable.
