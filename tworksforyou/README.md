# tworksforyou.com

**Tina Varughese — DEI, Belonging & Cross-Cultural Keynote Speaker**

A fast, SEO and GEO-optimized static website built with [Astro](https://astro.build).

---

## What's in this project

```
tworksforyou/
├── public/                    Static assets served as-is
│   ├── robots.txt             Allows AI crawlers (GPTBot, PerplexityBot, ClaudeBot, etc.)
│   ├── favicon.svg
│   └── og-default.svg         Social preview image (replace with real photo later)
├── src/
│   ├── data/site.ts           ★ ALL editable content: bio, keynotes, testimonials, FAQs
│   ├── content/blog/          Blog posts as .md files — add new ones here
│   ├── layouts/BaseLayout.astro   SEO + schema.org injected here automatically
│   ├── components/            Reusable pieces (Header, Footer, FAQ, CTA)
│   ├── pages/                 Each .astro file becomes a page
│   └── styles/global.css      Design system
├── astro.config.mjs
└── package.json
```

**Every page includes automatically:**

- Person + Organization JSON-LD schema (for GEO citation)
- Canonical URL, Open Graph, Twitter cards
- Sitemap entry
- FAQPage schema where applicable (homepage, keynotes)
- Service schema on keynote pages
- BlogPosting schema on blog posts
- Book schema on `/book/`

---

## Part 1: Deploy the site (30 minutes, one time)

You only do this once. After that, any content change is a simple file edit and git push (or drag-and-drop re-upload).

### Step 1 — Create a GitHub account (2 minutes)

1. Go to **[github.com/signup](https://github.com/signup)**
2. Use your email, pick a username (e.g. `tinavarughese`), create a password
3. Verify your email
4. On the welcome page, you can skip any "customize your experience" prompts

You don't need to learn Git — you'll use GitHub's web interface.

### Step 2 — Create a repository and upload the project (5 minutes)

1. Once logged in, click the **+** icon in the top-right → **New repository**
2. Repository name: `tworksforyou`
3. Set it to **Public** (free plan requires public repos for Cloudflare Pages)
4. Leave "Add a README" **unchecked** — this project already has one
5. Click **Create repository**

On the next screen, you'll see a mostly empty repo. Look for the link that says **"uploading an existing file"** near the top.

6. Click **uploading an existing file**
7. Open the `tworksforyou` folder on your computer, select **all files and folders inside it** (but NOT the `node_modules` folder or the `dist` folder if they exist — see "What to upload" below)
8. Drag them all onto the GitHub upload area
9. Wait for the upload to finish (1–3 min depending on your connection)
10. Scroll down, commit message: `Initial site`
11. Click **Commit changes**

**What to upload:**
- ✅ `public/` folder
- ✅ `src/` folder
- ✅ `astro.config.mjs`
- ✅ `package.json`
- ✅ `README.md`
- ✅ `.gitignore` (see below — create this file first)
- ❌ `node_modules/` — do NOT upload (huge, auto-generated)
- ❌ `dist/` — do NOT upload (auto-generated on deploy)

**Create a `.gitignore` file** before uploading. In the project folder, create a plain text file named `.gitignore` with this content:

```
node_modules/
dist/
.astro/
.env
.DS_Store
```

This tells Git to ignore those folders so they don't clutter your repo.

### Step 3 — Set up Cloudflare Pages (5 minutes)

1. Go to **[dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up)**
2. Create a free account (email + password)
3. Once logged in, in the left sidebar, click **Workers & Pages**
4. Click **Create application** → **Pages** tab → **Connect to Git**
5. Click **Connect GitHub**, authorize Cloudflare, and select the `tworksforyou` repository
6. Click **Begin setup**

On the build configuration screen:

| Field | Value |
|---|---|
| Project name | `tworksforyou` |
| Production branch | `main` |
| Framework preset | **Astro** (select from dropdown) |
| Build command | `npm run build` (auto-filled) |
| Build output directory | `dist` (auto-filled) |
| Root directory | *(leave empty)* |

7. Click **Save and Deploy**
8. Wait 2–3 minutes. You'll see a build log — when it finishes, Cloudflare gives you a URL like `https://tworksforyou.pages.dev`

**Visit that URL.** The site should be live. Click around. Everything should work.

If the build fails, the log will tell you exactly why. Most common issue: a typo in a file. Fix it in GitHub's web editor, commit, and Cloudflare re-deploys automatically.

### Step 4 — Point tworksforyou.com at Cloudflare (GoDaddy DNS, 5 minutes)

Now connect your real domain.

**In Cloudflare Pages:**

1. From your project dashboard, go to **Custom domains** tab
2. Click **Set up a custom domain**
3. Enter `tworksforyou.com` → click **Continue**
4. Cloudflare will show you DNS records to add. Keep this tab open.
5. Repeat the process and add `www.tworksforyou.com` as a second custom domain

Cloudflare will display the exact CNAME target it wants (something like `tworksforyou.pages.dev`). You'll paste that into GoDaddy.

**In GoDaddy:**

1. Log into **[godaddy.com](https://godaddy.com)**
2. Top-right, click your name → **My Products**
3. Find **tworksforyou.com** → click the three dots (or **DNS**) → **Manage DNS**
4. You'll land on the DNS Management page. You'll see a table of records.

**Delete these records first** (if they exist):
- The default **A record** with name `@` pointing to a GoDaddy parking IP
- Any **CNAME** with name `www` pointing to a GoDaddy placeholder
- Any GoDaddy "Parked" or "Forwarding" records

Click the pencil/edit icon next to each, then delete.

**Now add two new records:**

**Record 1 — root domain:**
| Field | Value |
|---|---|
| Type | `CNAME` |
| Name | `@` |
| Value | `tworksforyou.pages.dev` (whatever Cloudflare gave you) |
| TTL | 1 hour |

> ⚠️ GoDaddy historically didn't allow CNAME at `@` (called "CNAME flattening"). If GoDaddy refuses, use an **A record** instead with Cloudflare's anycast IPs: `172.66.0.96` and `172.66.0.97`. Cloudflare will tell you the current IPs to use on the custom domain setup screen. Just follow their instructions.

**Record 2 — www subdomain:**
| Field | Value |
|---|---|
| Type | `CNAME` |
| Name | `www` |
| Value | `tworksforyou.pages.dev` |
| TTL | 1 hour |

Click **Save** after each.

**Back in Cloudflare Pages**, the custom domain will show "Verifying" → then "Active" within 5–30 minutes. Once active, Cloudflare automatically issues a free SSL certificate. HTTPS will work.

**Test:** Visit `https://tworksforyou.com`. You should see your new site with a padlock in the address bar.

### Step 5 — Set up a 301 redirect from tworksforyou.ca → tworksforyou.com (10 minutes)

This preserves any SEO value your old site has built up. Without this, you start from zero.

**Option A — If tworksforyou.ca is on WordPress (most likely):**

1. Log into your WordPress admin
2. Install the free plugin **"Redirection"** by John Godley
3. Activate it, go to **Tools → Redirection**
4. Add a redirect rule:
   - Source URL: `/(.*)`
   - Target URL: `https://tworksforyou.com/$1`
   - Match: Regex
   - HTTP code: 301
5. Save. Test by visiting an old .ca page — it should redirect to .com

**Option B — If tworksforyou.ca is hosted somewhere else:**
Tell me where, and I'll give you the exact redirect method for that host (usually an `.htaccess` file or DNS forwarding).

**Option C — Simplest (but less SEO value):**
In the .ca domain registrar, set up "domain forwarding" to `https://tworksforyou.com` with "301 (permanent)" and "Forward with masking" turned **off**.

---

## Part 2: Post-launch checklist (20 minutes, do this within 48 hours)

### 1. Google Search Console

1. Go to **[search.google.com/search-console](https://search.google.com/search-console)**
2. Click **Add property** → **URL prefix** → enter `https://tworksforyou.com`
3. Verify ownership. **Easiest method:** HTML tag.
   - Google gives you a `<meta>` tag
   - In your GitHub repo, edit `src/layouts/BaseLayout.astro`
   - Paste the tag inside the `<head>` section (just below the existing meta tags)
   - Commit. Cloudflare auto-deploys in 2 min.
   - Come back to Search Console and click **Verify**
4. Once verified, go to **Sitemaps** in the left sidebar
5. Submit: `https://tworksforyou.com/sitemap-index.xml`
6. Google will crawl the site over the next few days.

### 2. Bing Webmaster Tools

1. Go to **[bing.com/webmasters](https://www.bing.com/webmasters)**
2. Sign in with a Microsoft account
3. Click **Add a site** → enter `https://tworksforyou.com`
4. **Tip:** Bing has a one-click import from Google Search Console — use it to skip re-verification
5. Submit the sitemap: `https://tworksforyou.com/sitemap-index.xml`

Bing matters because Bing powers Microsoft Copilot's AI answers.

### 3. Validate your schema markup

1. Go to **[search.google.com/test/rich-results](https://search.google.com/test/rich-results)**
2. Paste `https://tworksforyou.com/` → click **Test URL**
3. You should see: **Person**, **Organization**, **FAQPage** — all valid
4. Test a keynote page: `https://tworksforyou.com/keynotes/50-shades-of-beige/`
5. Test the book page: `https://tworksforyou.com/book/`
6. Test a blog post. If any show errors, send me the error and I'll fix it.

### 4. Check Core Web Vitals

1. Go to **[pagespeed.web.dev](https://pagespeed.web.dev)**
2. Test `https://tworksforyou.com/`
3. **Target: 95+ on both Mobile and Desktop.** Static Astro sites usually hit 98–100.

### 5. Verify AI bots can reach the site

Visit `https://tworksforyou.com/robots.txt` — you should see the file explicitly allowing GPTBot, PerplexityBot, ClaudeBot, Google-Extended, and others.

### 6. Baseline your AI visibility (for monthly tracking)

Run these 10 queries through **ChatGPT**, **Perplexity**, and **Google** (with AI Overviews on):

1. Best DEI keynote speakers in Canada
2. Cross-cultural communication keynote speaker
3. Calgary diversity and inclusion speaker
4. Author of 50 Shades of Beige
5. DEI speakers for HR conferences in Canada
6. Keynote speakers on belonging
7. Canadian keynote speakers on inclusive leadership
8. Tina Varughese
9. Cross-cultural sales training speaker
10. Best speakers on cultural diversity in the workplace

In a spreadsheet, log for each: **which platform, who got cited, was Tina cited, which page of hers if so.** Re-run monthly. This is your AI visibility scorecard.

---

## Part 3: How to update the site

### Edit bio, testimonials, keynotes, or FAQs

Open `src/data/site.ts` in GitHub's web editor (or on your computer). Everything lives here:
- `site` — name, email, phone, social links
- `credentials` — authority signals
- `keynotes` — each one auto-generates a page
- `testimonials`
- `faqs` — auto-generates FAQPage schema

Edit, commit. Cloudflare re-deploys in 2 minutes.

### Add a new blog post

1. Create a new file in `src/content/blog/` named `your-post-slug.md`
2. Copy the frontmatter format from an existing post:

```markdown
---
title: "Your post title"
description: "A one-sentence description for search engines and AI."
pubDate: 2026-04-15
updatedDate: 2026-04-15
category: "Belonging"
featured: false
---

Your content here in **markdown**.

## A heading

A paragraph.
```

3. Commit. Cloudflare re-deploys. The post appears at `/blog/your-post-slug/` and in the RSS feed automatically.

### Add a new keynote

Add an entry to the `keynotes` array in `src/data/site.ts`. A new page at `/keynotes/your-slug/` generates automatically on next deploy.

### Replace the placeholder OG image with a real one

The current `public/og-default.svg` is a text-only placeholder. For best social sharing, replace it with a 1200×630 JPG or PNG that includes a professional photo of Tina plus text.

1. Create the image (Canva has free 1200×630 templates)
2. Export as JPG
3. In GitHub, delete `public/og-default.svg` and upload `public/og-default.jpg`
4. In `src/layouts/BaseLayout.astro`, change the default image path from `.svg` to `.jpg`
5. Commit

---

## Part 4: Local development (optional)

If you ever want to preview changes on your own computer before pushing:

```bash
# One-time setup
npm install

# Start a local dev server
npm run dev
# Visit http://localhost:4321

# Test a production build
npm run build
npm run preview
```

You need Node.js 18+ installed. Download from [nodejs.org](https://nodejs.org).

---

## SEO + GEO features built in

- ✅ Static HTML — sub-second load times, perfect for Core Web Vitals
- ✅ Person + Organization schema on every page
- ✅ FAQPage schema on homepage and keynote pages
- ✅ Service schema on each keynote page
- ✅ BlogPosting schema with author, dates, publisher
- ✅ Book schema on `/book/`
- ✅ Canonical URLs, Open Graph, Twitter cards
- ✅ Auto-generated sitemap
- ✅ `robots.txt` explicitly allowing GPTBot, PerplexityBot, ClaudeBot, Google-Extended
- ✅ RSS feed at `/rss.xml`
- ✅ Semantic HTML with proper heading hierarchy
- ✅ Accessible (skip link, proper landmarks, reduced-motion support)
- ✅ Mobile-first responsive design
- ✅ Every page has a clear, GEO-extractable opening paragraph
- ✅ Lead-gen focused — every page ends with a "Book Tina" CTA

---

## Questions?

If anything breaks, the build fails, or you want to change the design — just come back to Claude and describe what you need. All the content lives in `src/data/site.ts` and `src/content/blog/`, so edits are easy to describe and easy to make.
