# Daniel Uwadia — Personal Website

A modern, performant personal website for Daniel Uwadia, built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## Tech Stack

- **Framework**: Next.js 16.5.0 (App Router, Turbopack)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4.3.3 with custom design tokens
- **Font**: Lato (300, 400, 700, 900 weights via Google Fonts CDN)
- **Icons**: Lucide React + custom SVG social icons
- **Content**: Static JSON files migrated from WordPress

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm 9+

### Installation

```powershell
npm install
```

### Development

```powershell
npm run dev
```

The dev server starts at `http://localhost:3000` by default.

### Production Build

```powershell
npm run build
npm start
```

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    blog/                 # Blog listing, pagination, posts, categories
    about/                # About/Profile page
    projects/             # Projects & Programs
    vision-2028/          # Vision 2028 initiative
    gallery/              # Photo gallery with lightbox
    contact/              # Contact form
    api/contact/          # Contact form API endpoint
    sitemap.ts            # XML sitemap generation
    robots.ts             # robots.txt generation
  components/
    layout/               # Header, Footer
    ui/                   # Button, ArticleCard, Breadcrumbs, Pagination, SocialIcons
    gallery/              # GalleryGrid, Lightbox
    forms/                # ContactForm
    editorial/            # BlogCategoryFilter
    seo/                  # JsonLd structured data
  content/                # Migrated WordPress content (JSON)
    posts/                # Individual post files + all-posts.json
    pages/                # Page content files
    categories.json       # Category mappings
    tags.json             # Tag mappings
    media.json            # Media library metadata
    url-mapping.json      # WordPress to Next.js URL mapping
  config/
    site.ts               # Site configuration, navigation, focus areas
  lib/
    content/posts.ts      # Content access layer (posts, categories, pagination)
    utils/index.ts        # Utility functions (formatDate, cn, stripHtml, etc.)
  types/
    index.ts              # TypeScript interfaces
public/
  assets/brand/           # SVG logos
```

## Brand Colors

| Token          | Value     | Usage                    |
|----------------|-----------|--------------------------|
| `brand-blue`   | `#1D45A8` | Primary / CTAs / links   |
| `brand-gold`   | `#EEC643` | Accent / highlights      |
| `brand-dark`   | `#101828` | Footer / dark surfaces   |

## Content Management

All content lives in `src/content/` as JSON files. To update content:

1. **Blog posts**: Edit files in `src/content/posts/` and update `all-posts.json`
2. **Pages**: Edit files in `src/content/pages/`
3. **Gallery**: The gallery pulls images from `media.json` — add new entries there
4. **Site config**: Edit `src/config/site.ts` for navigation, social links, focus areas

## SEO

- **Sitemap**: Auto-generated at `/sitemap.xml` from all pages and posts
- **robots.txt**: Generated at `/robots.txt`
- **Structured data**: JSON-LD for Person, WebSite, BlogPosting, BreadcrumbList
- **Meta tags**: Open Graph and Twitter Card tags on all pages
- **Security headers**: X-Content-Type-Options, X-Frame-Options, X-XSS-Protection, Referrer-Policy, Permissions-Policy

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values:

```
EMAIL_API_KEY=           # Email service API key (e.g., Resend, SendGrid)
EMAIL_FROM=              # Sender email address
EMAIL_TO=                # Recipient email address
NEXT_PUBLIC_SITE_URL=    # Production URL (defaults to https://danieluwadia.com)
```

## 301 Redirects

| Old URL    | New URL  |
|------------|----------|
| `/profile` | `/about` |

## Contact Form

The contact form at `/contact` and `/vision-2028` submits to `/api/contact` with:
- Server-side validation and length limits
- Rate limiting (5 requests per minute per IP)
- Consent checkbox required
- Ready for email service integration (see API route comments)

## Images

During development, images are served from the WordPress CDN (`danieluwadia.com`). For production deployment, download images to `public/` and update references.

## Deployment

The site is configured for static export and can be deployed to any static hosting provider (Vercel, Netlify, Cloudflare Pages, etc.). Do not deploy without explicit authorization from the site owner.
