# ASM Inspection Blog

Next.js landing page and blog reader for the ASM Home & Commercial Inspection blog subdomain.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example`:

```bash
UPLIFTAI_TOKEN=your-upliftai-token
```

3. Run locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Routes

- `/` - ASM-branded blog landing page with live UpliftAI article listing, category filters, and search.
- `/:slug` - server-rendered single article page with sanitized UpliftAI HTML content, article metadata, and ASM inspection CTA.

## UpliftAI

The app uses the server-side endpoints with a bearer token:

- Blog list: `GET https://api.upliftai.co/api/public/v1/blogs`
- Blog detail: `GET https://api.upliftai.co/api/public/v1/blog/{slug}`

Set the token as `UPLIFTAI_TOKEN` in the hosting provider for the blog subdomain.
