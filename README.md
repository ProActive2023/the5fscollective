# 5Fs Collective

The daily accountability app and landing page for **the5fscollective.com**.

Built by Quinn Skierski. Faith → Family → Finance → Fitness → Fulfillment.

## What's Inside

```
5fs-app/
├── index.html           Landing page (the5fscollective.com)
├── app/
│   ├── index.html       PWA daily check-in
│   ├── manifest.json    PWA manifest
│   ├── sw.js            Service worker (offline)
│   └── app.js           App logic + localStorage
├── css/
│   ├── style.css        Landing styles
│   └── app.css          PWA styles
└── assets/icons/        PWA icons (192, 512)
```

## Live Architecture

- **Domain:** the5fscollective.com (GoDaddy)
- **Hosting:** Cloudflare Pages (free, global CDN)
- **Repo:** GitHub → auto-deploys to Cloudflare Pages on push
- **Email:** hello@the5fscollective.com (GoDaddy Conversations)
- **Form:** Formspree (waitlist email capture)

## Deploy in 4 Steps

### 1. Push to GitHub (already done if Solomon set it up)

```bash
cd projects/5fs-app
git init
git add .
git commit -m "Initial 5Fs Collective build"
gh repo create the5fscollective --public --source=. --push
```

### 2. Connect Cloudflare Pages

1. Go to https://dash.cloudflare.com → Pages → Create a project
2. Connect to GitHub → select `the5fscollective` repo
3. Build settings: **None** (static site)
4. Output directory: `/` (root)
5. Deploy

### 3. Point GoDaddy to Cloudflare

**Option A — Easiest: Cloudflare custom domain**
1. In Cloudflare Pages → Custom domains → Add `the5fscollective.com`
2. Cloudflare gives you a CNAME record
3. In GoDaddy DNS → add the CNAME record they provide
4. Wait 5–30 min for DNS propagation

**Option B — Move DNS to Cloudflare entirely**
1. In Cloudflare → Add site → `the5fscollective.com`
2. Cloudflare provides 2 nameservers (e.g. `dale.ns.cloudflare.com`)
3. In GoDaddy → Domain Settings → Nameservers → Change → enter Cloudflare's
4. 1–24 hours for full propagation

### 4. Wire Up the Waitlist Form

1. Go to https://formspree.io → Sign up with hello@the5fscollective.com
2. Create a new form → name it "5Fs Waitlist"
3. Copy your form ID (looks like `xpwzjkqr`)
4. In `index.html`, replace the form action:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" ...>
   ```
5. Push the change → Cloudflare auto-deploys

## Install the PWA on iPhone

1. Open Safari → go to `the5fscollective.com/app/`
2. Tap Share → "Add to Home Screen"
3. App icon appears on home screen, opens fullscreen, works offline

## Local Dev

Just open `index.html` in a browser. For the PWA service worker to work, serve via local HTTP:

```bash
cd projects/5fs-app
python3 -m http.server 8000
# open http://localhost:8000
```

## Roadmap

- [ ] Add real PWA icons (192×192, 512×512)
- [ ] Replace placeholder testimonials with real founder quotes
- [ ] Set up Formspree form
- [ ] Move DNS to Cloudflare
- [ ] Native iOS app (after PWA validation)
- [ ] Coach dashboard / Skool integration
- [ ] Pillar journaling per F

---

© 2026 5Fs Collective
