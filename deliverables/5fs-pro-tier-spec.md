# 5Fs Collective App — Pro Tier Feature Specification
**Version:** 1.0 | **Date:** 2026-05-03  
**Owner:** Quinn Skierski, Founder  
**Status:** Ready for Dev Team  
**Document type:** Product specification — share with engineering and design

---

## Overview

The 5Fs app launches with a free tier and a Pro tier. This document defines the Pro tier in full: every feature, its user value, backend cost, development complexity, and the order to build it.

**Pricing:**
- Free tier: Core daily tracking, 14-day history limit
- Pro tier: $9.00/month recurring OR $79.00/year (saves $29 — 27% discount)
- Upgrade prompt: Triggered after Day 3 of active usage
- Conversion target: 3–5% of active free users → Pro

---

## Tiers at a Glance

| Feature | Free | Pro |
|---------|------|-----|
| Daily 5Fs scoring | ✅ | ✅ |
| History | 14 days | Unlimited |
| Per-pillar journaling | ❌ | ✅ |
| Weekly AI 5F Report (PDF) | ❌ | ✅ |
| Analytics dashboard | ❌ | ✅ |
| Weak pillar alerts | ❌ | ✅ |
| Skool paid tier access | ❌ | ✅ |
| Data export (CSV) | ❌ | ✅ |
| Priority support | ❌ | ✅ |

---

## Feature Specifications (Priority Order)

---

### Feature 1 — Unlimited History (MVP)

**Priority:** 1 — Build first. This is the anchor value prop.

**What it does:**  
Free users can view and interact with only their last 14 days of daily 5Fs scores. Pro users see every score they've ever logged, from Day 1 forward. No data is deleted for free users — it's stored but gated.

**User value:**  
Momentum is visible only over time. A user 90 days in who can see their [PILLAR] trend from 2.1 to 3.8 has living proof the system works. Without history, they're flying blind. This is the clearest reason to upgrade.

**API / Backend cost:**  
Minimal. Database storage is the only cost. Assuming PostgreSQL (Supabase):
- Average score record: ~200 bytes
- 365 daily records/year = ~73 KB per user/year
- At $0.021/GB on Supabase: **$0.0015/user/year** — effectively free
- At 10,000 Pro users: ~$15/year in storage

**Development complexity:** Easy  
- History query already exists — change the WHERE clause from `created_at > NOW() - INTERVAL '14 days'` to no date filter for Pro users
- Add a gate: `if user.tier === 'pro'` → unrestricted query
- UI: no change; just more records display

**Build estimate:** 2–4 hours backend, 1 day UI polishing

---

### Feature 2 — Per-Pillar Journaling (MVP)

**Priority:** 2 — Adds stickiness and daily engagement.

**What it does:**  
Pro users can write a short journal note for each of the 5 pillars every day. Notes are attached to that day's score entry. Each pillar has its own entry field, prompt, and history view. Prompts rotate weekly and align with framework content.

**Example prompts:**
- Faith: "What did you lean on God for today?"
- Finance: "Where did you act from scarcity vs. abundance today?"
- Fitness: "What did your body tell you today that you listened to?"
- Family & Friends: "Who did you invest in today — and how?"
- Fulfillment: "Did what you did today align with your 500-Year Goal? Why or why not?"

**User value:**  
Scoring is data. Journaling is context. Together they explain *why* a score moved, not just *that* it moved. This is the feature that makes the 5Fs feel like a genuine life operating system, not just a tracker. High retention driver.

**API / Backend cost:**  
Storage only. Average journal note: ~500 characters = ~500 bytes × 5 pillars × 365 days = ~0.9 MB/user/year  
At 10,000 Pro users: ~9 GB/year → **~$0.19/year total** on Supabase

**Development complexity:** Medium  
- New `journal_entries` table: `user_id`, `date`, `pillar`, `note_text`, `created_at`
- API endpoints: POST, GET, DELETE journal entry
- UI: Add text area below each pillar score input; history tab per pillar with entry list
- Prompt rotation: Static array of weekly prompts, keyed to ISO week number

**Build estimate:** 2–3 days backend, 3–4 days frontend/UX

---

### Feature 3 — Weekly AI-Generated 5F Report (PDF) (MVP)

**Priority:** 3 — Highest perceived value. This is the "wow" feature.

**What it does:**  
Every Monday morning, Pro users receive a PDF report covering their previous week's 5Fs performance. The report is AI-generated (Gemini API) using their actual scores and journal notes.

**Report sections:**
1. **Weekly Scorecard** — All 5 pillars with scores (Mon–Sun), trend vs. prior week
2. **Pillar Spotlight** — AI analysis of the weakest pillar with 3 personalized recommendations
3. **Bright Spots** — Highest-scoring pillar with what drove it
4. **Journal Insights** — Patterns identified across the week's journal entries (key themes, recurring language)
5. **This Week's Focus** — One specific action for the most critical pillar, framed in Quinn's voice
6. **Score Graph** — 7-day trend line, all 5 pillars

**User value:**  
This is the feature users will screenshot and share. A PDF that tells you, in plain language, what your data means — personalized to your week — is a $97-value deliverable at minimum. At $9/month, this alone justifies Pro.

**API / Backend cost (Gemini API):**

Gemini 1.5 Flash pricing (as of Q1 2026):
- Input: $0.075 per 1M tokens
- Output: $0.30 per 1M tokens

Per report estimate:
- Input: ~800 tokens (system prompt + user data JSON) → $0.00006
- Output: ~600 tokens (report content) → $0.00018
- Total per report: **~$0.00024**
- Per user per month (4 reports): **~$0.001**
- At 10,000 Pro users: **~$10/month** in AI costs

PDF generation (using Puppeteer/wkhtmltopdf serverless):
- ~$0.002/report (Lambda compute)
- At 10,000 Pro users: **~$80/month**

**Total AI + PDF cost at 10K users: ~$90/month ($0.009/user/month)**

**Development complexity:** Hard  
- Background job system (cron: every Monday 6 AM ET)
- Query user's weekly scores + journal notes
- Build structured prompt: score array + journal excerpts → Gemini completion
- Parse AI output → populate PDF template (HTML → PDF via Puppeteer)
- Store PDF in Supabase Storage, send download link via email / in-app notification
- UI: "My Reports" library view, download button per week

**Build estimate:** 1.5–2 weeks full-stack (including PDF template design)

---

### Feature 4 — Analytics Dashboard (Phase 2)

**Priority:** 4 — Builds long-term retention; adds stickiness after first 30 days.

**What it does:**  
A data visualization screen in the app showing:
- **Trend lines** for each pillar over 30 / 90 / 365 days
- **Heatmap** — calendar view of overall daily score (color-coded 1–5)
- **Pillar correlation** — which pillars move together (e.g., Fitness up → Fulfillment up)
- **Personal best tracking** — highest weekly average per pillar, all time
- **Weak pillar alerts** — push notification when a pillar averages below 2.0 for 3+ consecutive days

**User value:**  
Data without insight is noise. The analytics dashboard turns a month of daily check-ins into a self-improvement intelligence tool. Users who see their own patterns become advocates. This is the feature that generates word-of-mouth.

**API / Backend cost:**  
Compute only (charting is client-side). At scale, aggregate queries can be cached:
- Daily cache refresh: negligible Lambda cost
- Estimated: **$0.50–1.00/month per 1,000 Pro users** at compute

**Development complexity:** Hard  
- Chart library integration (Recharts, Victory, or ApexCharts for React Native)
- Aggregate queries with date bucketing (daily → weekly → monthly averages)
- Correlation algorithm (simple Pearson correlation between pillar pairs)
- Push notification system (FCM for Android, APNs for iOS)
- Heatmap rendering: custom grid component
- Personal best calculation: maintained in user profile table on each score write

**Build estimate:** 2–3 weeks (design-heavy; multiple chart types)

---

### Feature 5 — Skool Paid Tier Access (MVP — managed externally)

**Priority:** 5 — Bundled value; low build cost since Skool manages the community.

**What it does:**  
Pro subscribers receive access to the paid tier of the 5Fs Collective Skool community. This includes exclusive channels, monthly live Q&A with Quinn, and first access to new resources.

**User value:**  
Community is the moat. Skool paid tier adds human accountability that the app cannot provide algorithmically. For users who are 30+ days in, this community becomes more valuable than the app itself — which is the goal.

**API / Backend cost:**  
Skool charges creators per member for paid tiers. Estimated $5–15/month per Skool paid member (varies by plan).
- This is a pass-through cost bundled into the $9/month Pro price
- At volume, negotiate Skool creator pricing or migrate to in-house community

**Development complexity:** Easy  
- Webhook from payment processor (Stripe) → Skool API invite on Pro upgrade
- Revoke access on subscription cancellation
- No in-app UI required beyond "Access Community" button deep-linking to Skool

**Build estimate:** 1–2 days (Stripe webhook + Skool API integration)

---

### Feature 6 — Data Export (CSV) (Phase 2)

**Priority:** 6 — Trust signal; low usage but high value to power users.

**What it does:**  
Pro users can export their complete score and journal history as a CSV file. Fields: Date, Faith score, Family score, Finance score, Fitness score, Fulfillment score, Total score, Journal notes per pillar.

**User value:**  
Power users and coaches want to take their data with them. CSV export is a trust signal ("you own your data") and a practical tool for users who track manually in spreadsheets or want to share data with their coach.

**API / Backend cost:**  
Negligible. One-time query + CSV generation is ~$0.001/export event.

**Development complexity:** Easy  
- Query all user scores + journal entries
- Stream as CSV response or generate file → Supabase Storage link
- In-app: "Export Data" button in settings → download link
- Async for large datasets (>365 days); email delivery option

**Build estimate:** 1 day

---

## Pricing Strategy — Full Detail

### Tier Structure
```
FREE TIER
├── Daily 5Fs scoring: ✅
├── Score history: 14 days only
├── Basic dashboard: today + 7-day summary
├── Onboarding email sequence: ✅ (see separate doc)
└── Community: Free Skool tier only

PRO TIER — $9/month or $79/year
├── Everything in Free
├── Unlimited history
├── Per-pillar journaling
├── Weekly AI PDF report
├── Analytics dashboard + alerts
├── Skool paid tier access
└── CSV data export
```

### Pricing Psychology
- **$9/month** anchors against Calm ($14.99), Headspace ($12.99), Notion ($10)
- **$79/year** = $6.58/month effective — 27% discount, clearly shown
- **Monthly vs. annual:** Default to showing annual first (higher LTV, lower churn)
- **Trial:** No free trial of Pro — free tier does the trial job; upgrade is a clear value decision

### Upgrade Trigger Timing
- **Day 3:** User has logged 3+ daily scores. Show upgrade modal with this message:
  > "You've logged [X] days. Pro users see exactly where your [WEAKEST_PILLAR] started improving — and when. Unlock unlimited history for $9/month."
- **Contextual trigger:** When user tries to view score older than 14 days → show gate with upgrade CTA
- **Weekly report tease:** On Monday morning, free users receive a simplified text-only version of the weekly report with a "Full AI PDF included with Pro" CTA

### Conversion Targets
| Stage | Metric | Target |
|-------|--------|--------|
| Free users (30-day active) | → Pro conversion | 3–5% |
| Monthly → Annual upsell | % of monthly subscribers | 25% within 90 days |
| Pro churn (monthly) | Cancelled / total | <5%/month |
| LTV (monthly Pro) | Monthly: ~$9 × avg tenure | Target 24-month avg → $216 LTV |
| LTV (annual Pro) | Year 1 → Year 2 renewal | Target 60% renewal → $158 avg LTV |

---

## Pro Tier Roadmap

### MVP (Launch with)
1. ✅ Unlimited history
2. ✅ Per-pillar journaling
3. ✅ Weekly AI PDF report
4. ✅ Skool paid tier access

**Rationale:** These four features justify $9/month on day one. History + journaling make the app sticky. The AI report is the hero feature that drives word-of-mouth. Skool adds human accountability.

### Phase 2 (30–60 days post-launch)
5. ✅ Analytics dashboard + weak pillar alerts
6. ✅ Data export (CSV)

**Rationale:** Dashboard requires more design time; launch without it, add it as a "look what's new" retention hook for early subscribers.

### Phase 3 (60–120 days post-launch)
7. 🔲 Coaching integration — link Pro account to a certified 5Fs coach; coach sees your scores + weekly report
8. 🔲 Personalized AI recommendations — weekly, pillar-specific micro-challenges based on score trends
9. 🔲 Team/family mode — shared dashboard for accountability partners

---

## Cost Analysis

### Per-User Monthly COGS (Pro, at steady state)

| Cost Component | Monthly Cost/User |
|---------------|-----------------|
| Database storage (scores + journals) | $0.0005 |
| Gemini API (4 weekly reports) | $0.001 |
| PDF generation (4 reports) | $0.008 |
| Skool community (est. pass-through) | $1.00–2.00 |
| Email delivery (8 emails/month) | $0.02 |
| Stripe processing (2.9% + $0.30) | $0.56 (monthly) / $0.23 (annual) |
| Compute/hosting (share of infra) | $0.10 |
| **Total COGS (monthly plan)** | **~$1.70–2.70/user/month** |
| **Total COGS (annual plan, monthly)** | **~$1.37–2.37/user/month** |

### Margin Analysis

| Scenario | Revenue/User | COGS | Gross Margin |
|----------|-------------|------|-------------|
| Monthly plan | $9.00 | ~$2.20 | ~$6.80 (76%) |
| Annual plan (monthly equiv.) | $6.58 | ~$1.87 | ~$4.71 (72%) |

**Target: 70% gross margin → ✅ Both plans exceed target**

### Storage Costs at Scale (Database, 10K Pro users)

| Data type | Size/user/year | 10K users/year |
|-----------|---------------|---------------|
| Score records | ~73 KB | 730 MB |
| Journal notes | ~900 KB | 9 GB |
| PDF reports | ~500 KB × 52 = 26 MB | 260 GB |
| **Total** | ~27 MB/user/year | **~270 GB/year** |

Supabase Pro plan storage: $0.021/GB → **~$5.67/month** for 10K users at steady state.  
PDF storage is the largest cost driver — use lifecycle policies to archive reports older than 6 months to cold storage ($0.004/GB).

---

## Competitive Positioning

| App | Pricing | Core Value | Funnel |
|-----|---------|-----------|--------|
| **Finch** (self-care) | Free + IAP ($4.99–9.99 one-time) | Emotional check-in, pet metaphor | Free → occasional IAP purchase |
| **Headspace** | $12.99/month | Meditation + sleep content | Free → subscription |
| **Calm** | $14.99/month | Meditation + sleep content | Free → subscription |
| **Reflectly** | $7.99/month | AI journal | Free → subscription |
| **5Fs Collective** | Free + $9/month or $79/yr | Life framework + coaching funnel | Free → Pro → Certified coaching |

**Key differentiator:**  
Every competitor sells content or calm. The 5Fs sells *a system* — scored, tracked, and coached. The Pro tier is not a paywall for content. It is a performance intelligence layer that makes the system measurably more effective.

**The upsell beyond Pro:**  
Pro users who are 60+ days active and engaged are the primary pipeline for:
- Executive Coaching ($1,500–3,000/month)
- Mastermind membership ($5,000–15,000/year)
- Coach Certification ($1,000–5,000)

The $9/month Pro tier is an acquisition vehicle for a $25K+ LTV coaching client. Design accordingly.

---

## Dev Team Handoff Checklist

### Before Dev Starts
- [ ] Stripe account configured with Pro monthly ($9) and Pro annual ($79) price IDs
- [ ] Supabase schema updated: `subscriptions` table, `journal_entries` table, `reports` table
- [ ] Gemini API key provisioned and quota checked
- [ ] Skool API access confirmed (or webhook-based invite method validated)
- [ ] PDF template designed (Figma → HTML)
- [ ] Upgrade flow wireframes approved by Quinn

### Definition of Done — MVP
- [ ] Pro users see unlimited history in score timeline
- [ ] Pro users can write and read journal notes per pillar per day
- [ ] Weekly report generated every Monday 6 AM ET for all Pro users
- [ ] PDF delivered via in-app notification + email
- [ ] Skool invite triggered on successful Pro subscription
- [ ] Non-Pro users see upgrade gate on day 3 and on history overflow
- [ ] Monthly and annual plans working in Stripe with correct webhook handling
- [ ] Cancel → Skool access revoked within 24 hours
- [ ] All features gated server-side (not just client-side)

---

## Summary

**Pro MVP = 4 features, ~3–4 weeks of dev work.**  
**Revenue potential at 5% conversion of 1,000 active free users:** 50 Pro users × $9 = $450 MRR on day one.  
**Revenue potential at 5% conversion of 10,000 active free users:** 500 Pro users × $9 = $4,500 MRR.  
**Break-even point:** 15 Pro users ($135/month) covers Gemini + PDF costs for 1,000 users.

The Pro tier is not designed to be the revenue ceiling. It is designed to be the conversion floor — a $9 commitment that identifies serious users and routes them toward $25K+ coaching relationships.

---

*Document owner: Elon (Business OS) | Spec reviewed for: Quinn Skierski | 5Fs Collective*
