[![Netlify Status](https://api.netlify.com/api/v1/badges/35da0cda-f36a-4bed-be4d-d4db0edc00ba/deploy-status)](https://app.netlify.com/sites/alexjenkinsonblog/deploys)

# alexjenkinson.com

My personal site and portfolio, built with React, TypeScript and Vite. It shows my work, experience and writing.

## 🚀 Features

- Modern, responsive design
- Blog posts written in Markdown
- Light and dark mode (follows system, with a toggle)
- Fast and optimized performance
- TypeScript for type safety
- Plain CSS with custom properties

## 🛠️ Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- React Markdown
- Remark GFM

## 🏃‍♂️ Running Locally

1. Clone the repository

```bash
git clone https://github.com/paragonjenko/blog-alexjenkinson.git
cd blog-alexjenkinson
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🔨 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📝 Content

- Blog posts: Markdown in `src/content/blog/`, with frontmatter.
- Projects: Markdown in `src/content/projects/`.
- Home page facts, experience and case studies: `src/data/profile.ts`.

## 📦 Deployment

This site is automatically deployed to Netlify when changes are pushed to the main branch.

## 📄 License

MIT © Alex Jenkinson


## 🔗 Posts from ideaSquared

Posts I write on [ideasquared.co.uk](https://ideasquared.co.uk) appear in the Writing list here and link out. The content is not copied, so ideaSquared stays the original.

How it works:

1. `npm run build` first runs `scripts/fetch-external-posts.mjs`.
2. It reads ideaSquared's [JSON Feed 1.1](https://www.jsonfeed.org/version/1.1/) (default `https://ideasquared.co.uk/blog/feed.json`, override with `IDEASQUARED_FEED_URL`).
3. It keeps items whose `authors` include `Alex Jenkinson` and saves title, summary, date, tags and URL to `src/data/external-posts.json`.
4. If there is no feed, it reads `https://ideasquared.co.uk/sitemap.xml`, opens each `/blog/<slug>/` page, and uses `<meta name="author">` (must start with `Alex Jenkinson`), `og:title`, `og:description`, `og:url` and the first `<time datetime>`. This is how it works today.
5. If neither can be fetched, the saved file is kept and the build carries on.

A feed is optional. If ideaSquared adds one, it takes priority. Each item needs:

```json
{
  "id": "https://ideasquared.co.uk/blog/my-post/",
  "url": "https://ideasquared.co.uk/blog/my-post/",
  "title": "My post",
  "summary": "One or two sentences.",
  "date_published": "2026-12-01T09:00:00Z",
  "authors": [{ "name": "Alex Jenkinson", "url": "https://alexjenkinson.com" }],
  "tags": ["engineering"]
}
```

To pick up new posts straight away, create a Netlify build hook for this site and call it (POST) from ideaSquared's deploy. Otherwise they appear on the next deploy of this site.
