# Samuel Mansfield Ansumana — Portfolio

A production-ready Next.js 14 portfolio website with EmailJS contact form, SEO, and Vercel deployment config.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables (see below)
cp .env.local.example .env.local

# 3. Run dev server
npm run dev
# → Open http://localhost:3000
```

---

## 📧 EmailJS Setup (Contact Form)

The contact form uses [EmailJS](https://emailjs.com) — no backend needed, emails go straight to your inbox.

### Step 1 — Create a free EmailJS account
Go to https://www.emailjs.com and sign up for free.

### Step 2 — Add an Email Service
1. Dashboard → **Email Services** → **Add New Service**
2. Choose Gmail (or any provider)
3. Connect your email account
4. Copy your **Service ID** (looks like `service_xxxxxxx`)

### Step 3 — Create an Email Template
1. Dashboard → **Email Templates** → **Create New Template**
2. Use these template variables in your template:

```
Subject: New message from {{user_name}}: {{subject}}

From: {{user_name}} ({{user_email}})
Subject: {{subject}}

Message:
{{message}}
```

3. Copy your **Template ID** (looks like `template_xxxxxxx`)

### Step 4 — Get your Public Key
1. Dashboard → **Account** → **General**
2. Copy your **Public Key**

### Step 5 — Add to .env.local
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxx
```

---

## 🛠 Customisation

All your personal content lives in **one file**:

```
src/lib/data.ts
```

Edit this file to update:
- Your name, bio, email, location
- Social media links
- Skills list
- Projects (title, description, tags, links)
- Services and pricing
- Achievements and certifications

### Updating your photo
Replace `public/samuel.jpg` with your own photo.
Recommended: square crop, at least 600×600px, JPEG format.

### Adding a real CV
Place your CV PDF at `public/samuel-mansfield-ansumana-cv.pdf`

---

## 🌐 Deploying to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
# Follow the prompts
```

### Option B — GitHub + Vercel Dashboard
1. Push this project to a GitHub repo
2. Go to https://vercel.com → **New Project**
3. Import your GitHub repo
4. Add your environment variables in the Vercel dashboard:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
   - `NEXT_PUBLIC_SITE_URL` → `https://your-domain.com`
5. Click **Deploy** 🎉

### Custom Domain
In the Vercel dashboard → your project → **Settings → Domains**
Add `samuelmansumana.dev` (or your chosen domain) and follow the DNS instructions.

---

## 📁 Project Structure

```
samuel-portfolio/
├── public/
│   ├── samuel.jpg          ← Your profile photo
│   ├── samuel-mansfield-ansumana-cv.pdf ← Your CV (add this)
│   ├── og-image.jpg        ← Social share image (1200×630)
│   └── site.webmanifest
├── src/
│   ├── app/
│   │   ├── layout.tsx      ← SEO meta tags, Open Graph
│   │   ├── page.tsx        ← Page assembly
│   │   └── globals.css     ← Design tokens & global styles
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx        ← Typing animation + your photo
│   │   ├── About.tsx
│   │   ├── Projects.tsx    ← Filterable project grid
│   │   ├── Services.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx     ← EmailJS form
│   │   ├── Footer.tsx
│   │   └── WhatsAppFAB.tsx
│   └── lib/
│       └── data.ts         ← ✏️ EDIT ALL YOUR CONTENT HERE
├── .env.local.example      ← Copy to .env.local and fill in
├── vercel.json
├── next.config.js
└── tailwind.config.js
```

---

## ✅ Production Checklist

Before going live:

- [ ] Update all content in `src/lib/data.ts`
- [ ] Replace `public/samuel.jpg` with best photo
- [ ] Add your CV at `public/samuel-mansfield-ansumana-cv.pdf`
- [ ] Create a 1200×630 `public/og-image.jpg` for social sharing
- [ ] Set up EmailJS and fill in `.env.local`
- [ ] Update `NEXT_PUBLIC_SITE_URL` in `.env.local`
- [ ] Update social links in `src/lib/data.ts`
- [ ] Update WhatsApp number in `src/lib/data.ts`
- [ ] Deploy to Vercel
- [ ] Connect custom domain

---

## 🏗 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | CSS-in-JS + Tailwind CSS |
| Fonts | Playfair Display + DM Sans + JetBrains Mono |
| Email | EmailJS (no backend) |
| Images | Next.js Image (auto-optimized) |
| Deployment | Vercel |
| SEO | Next.js Metadata API + Open Graph |

---

Built with ❤️ — Samuel Mansfield Ansumana, Freetown, Sierra Leone.
