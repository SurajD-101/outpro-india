# Outpro.India — Corporate Website

A modern, high-performance corporate website for **Outpro.India**, built to spec per the Unlox project brief.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) + React 18 |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Backend (API) | Node.js (add `/api` routes in Next.js OR separate Express server) |
| Database | PostgreSQL / MongoDB (for contact forms, CMS content) |
| CMS (optional) | Custom CMS via Next.js API routes OR headless WordPress |
| Analytics | Google Analytics 4 (GA4) + Google Search Console |
| Hosting | Vercel (recommended for Next.js) OR AWS / GCP |
| CDN | Cloudflare (DNS + CDN) |

---

## Project Structure

```
outpro-website/
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── layout.js          # Root layout (Navbar + Footer)
│   │   ├── page.js            # Home page
│   │   ├── about/page.js      # About Us
│   │   ├── services/page.js   # Services
│   │   ├── portfolio/page.js  # Portfolio / Case Studies
│   │   ├── testimonials/page.js # Testimonials
│   │   └── contact/page.js    # Contact
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.js      # Sticky, transparent-to-solid navbar
│   │   │   └── Footer.js      # Full footer with links, socials, contact
│   │   ├── ui/                # Reusable UI components (add as needed)
│   │   └── sections/          # Page-specific section components
│   └── styles/
│       └── globals.css        # Global styles + Tailwind + custom classes
├── public/                    # Static assets (logo, favicon, OG image)
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Local Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## Brand Tokens (Placeholder — Replace with Outpro.India brand assets)

| Token | Value | Use |
|---|---|---|
| `brand-navy` | `#0A1628` | Primary background, headings |
| `brand-blue` | `#1A3A6B` | Secondary backgrounds |
| `brand-accent` | `#2563EB` | CTAs, links, icons |
| `brand-gold` | `#F59E0B` | Accent highlights, star ratings |
| `brand-light` | `#EFF6FF` | Light section backgrounds |
| `brand-slate` | `#64748B` | Body text |

**Typography:**
- Display: `Playfair Display` (headings, hero)
- Body: `Inter` (all body copy, UI)

---

## Pages Delivered

| Page | Route | Status |
|---|---|---|
| Home | `/` | ✅ Complete |
| About Us | `/about` | ✅ Complete |
| Services | `/services` | ✅ Complete |
| Portfolio | `/portfolio` | ✅ Complete |
| Testimonials | `/testimonials` | ✅ Complete |
| Contact | `/contact` | ✅ Complete |

### Future Additions (Architecture Ready)
- Blog → `/blog` (add `src/app/blog/page.js`)
- Career Page → `/careers`
- Partner Program → `/partners`

---

## Integrations

### Google Analytics 4
Replace `GA_MEASUREMENT_ID` in `src/app/layout.js` with your actual GA4 Measurement ID.

```js
gtag('config', 'G-XXXXXXXXXX');
```

### Google Search Console
Add the verification meta tag in `src/app/layout.js`:
```html
<meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" />
```

### Contact Form Backend
The contact form in `/contact/page.js` currently has a mock submit. To wire it to a real backend:

1. Create `src/app/api/contact/route.js`
2. Use Nodemailer / SendGrid / Resend to send emails
3. Optionally save leads to PostgreSQL / MongoDB

### CRM Integration (Optional)
- **HubSpot**: Add `@hubspot/api-client` and POST to HubSpot Contacts API on form submit
- **Zoho CRM**: Use Zoho CRM REST API

### Live Chat (Optional)
Add Tawk.to or Crisp snippet before `</body>` in `layout.js`.

---

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel deploy
```

Or connect GitHub repo to Vercel dashboard for CI/CD.

### AWS / GCP / Azure
1. `npm run build`
2. Serve `.next/` with PM2 + Nginx
3. Point Cloudflare DNS to your server IP
4. Install SSL via Certbot (Let's Encrypt)

---

## Performance Targets

| Metric | Target | How Achieved |
|---|---|---|
| Load Time | < 2.5s | Next.js SSG/SSR, lazy loading, CDN |
| PageSpeed Mobile | 90+ | Image optimization, minified CSS/JS |
| PageSpeed Desktop | 95+ | Next.js built-in optimizations |
| Lazy Loading | ✅ | `next/image` lazy by default |
| Minified CSS/JS | ✅ | Next.js build pipeline |
| CDN | Cloudflare | Configure after deployment |

---

## Deliverables Checklist

- [x] Source code (this repository)
- [x] All core pages (Home, About, Services, Portfolio, Testimonials, Contact)
- [x] Responsive design (mobile, tablet, desktop)
- [x] GA4 integration placeholder
- [x] Contact form with validation
- [x] Scalable architecture (add Blog, Careers, Partners easily)
- [ ] Live deployment (deploy to Vercel/AWS)
- [ ] SSL installation (handled at deployment)
- [ ] DNS/domain mapping (configure in Cloudflare)
- [ ] User manual (see MANUAL.md)

---

## Maintenance Plan

| Task | Frequency |
|---|---|
| Security updates (npm audit fix) | Monthly |
| Dependency upgrades | Quarterly |
| Content updates | As needed (via code or CMS) |
| Performance audit | Quarterly |
| SSL renewal | Auto (Let's Encrypt / Vercel) |
| Database backups | Daily automated |

---

*Built by [Your Name] for Outpro.India — Unlox Major Project*
