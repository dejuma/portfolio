# olesin.me

My portfolio: a short CV, learning notes and architecture case studies.

Built with Next.js (App Router), Tailwind CSS and MDX, and hosted on Vercel.

## Run it locally

Needs Node.js 20.9 or later and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```

## Add a post

Create an `.mdx` file in `src/content/learning` or `src/content/architecture`. The file name becomes the address. Start it with:

```js
export const meta = {
  title: "Post title",
  date: "2026-12-24", // newest first
  tags: ["Topic"],
  summary: "One sentence.",
  draft: true, // delete this line to publish
};
```

Drafts appear locally and on Vercel previews, but not on the live site.

Case studies use these headings: Context, Requirements, Options considered, Decision, Trade-offs, What I'd change.

For a diagram, use a `mermaid` code block. Add `accTitle` and `accDescr` lines so screen readers can describe it.

## Update the CV

Replace `public/oluwadunsin-olesin-cv.pdf`, keeping the file name, and update the text in `src/lib/site.js` to match.
