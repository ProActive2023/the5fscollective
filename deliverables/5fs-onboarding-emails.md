# 5Fs Collective — Onboarding Email Sequence
**Version:** 1.0 | **Last Updated:** 2026-05-03  
**Brand Colors:** Navy #0A1628 | Gold #C9A84C  
**From:** Quinn Skierski <hello@the5fscollective.com>  
**Sequence:** 5 emails over 6 days, triggered by weakest 5F pillar

---

## Email 1 — Welcome (Immediate, Day 0)

### A/B Subject Lines
- **A:** "Welcome to the 5Fs — Here's Your Personal Blueprint"
- **B:** "Your 5Fs Score Is In — Let's Build From Here"

### Plain-Text Version
```
Hey [FIRST_NAME],

Welcome to the 5Fs Collective. I'm Quinn — and I'm glad you're here.

You just took your first step toward living with reserves, not reservations. That means having enough — in every area of life that actually matters.

Here's your 5Fs snapshot:
- Faith: [SCORE]/5
- Family & Friends: [SCORE]/5
- Finance: [SCORE]/5
- Fitness: [SCORE]/5
- Fulfillment: [SCORE]/5

Your weakest pillar right now: [WEAKEST_PILLAR]

That's not a problem. That's your starting point.

The 5Fs isn't a journaling app. It's an operating system — built to help you score, track, and improve the five areas that determine whether you're thriving or just surviving.

Here's what to do right now:
1. Confirm your email by clicking the link below
2. Download the 5Fs app (iOS / Android)
3. Log your first daily score

The next email arrives tomorrow with your first real exercise. It takes 5 minutes and will tell you something about yourself you haven't stopped to see.

Let's get to work.

— Quinn

P.S. — Your weakest pillar gets the most attention first. That's how we build reserves.

[CONFIRM EMAIL]   [DOWNLOAD APP]

---
5Fs Collective | hello@the5fscollective.com
[Unsubscribe] | [Manage Preferences]
```

### HTML Template
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to the 5Fs Collective</title>
  <style>
    body { margin: 0; padding: 0; background-color: #f4f4f4; font-family: Georgia, serif; }
    .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; }
    .header { background-color: #0A1628; padding: 40px 40px 30px; text-align: center; }
    .header img { width: 120px; }
    .header h1 { color: #C9A84C; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; margin: 16px 0 0; }
    .body { padding: 40px; }
    .body h2 { color: #0A1628; font-size: 26px; line-height: 1.3; margin: 0 0 20px; }
    .body p { color: #333333; font-size: 16px; line-height: 1.7; margin: 0 0 16px; }
    .score-card { background: #0A1628; border-radius: 8px; padding: 24px; margin: 24px 0; }
    .score-card h3 { color: #C9A84C; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 16px; }
    .score-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid rgba(201,168,76,0.2); }
    .score-row:last-child { border-bottom: none; }
    .score-label { color: #ffffff; font-size: 15px; }
    .score-value { color: #C9A84C; font-size: 15px; font-weight: bold; }
    .weakness-callout { background: #FFF8E7; border-left: 4px solid #C9A84C; padding: 16px 20px; margin: 20px 0; border-radius: 0 4px 4px 0; }
    .weakness-callout p { color: #0A1628; font-size: 15px; margin: 0; }
    .steps { margin: 24px 0; }
    .step { display: flex; align-items: flex-start; margin-bottom: 14px; }
    .step-num { background: #C9A84C; color: #0A1628; width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: bold; flex-shrink: 0; margin-right: 14px; margin-top: 2px; }
    .step-text { color: #333; font-size: 15px; line-height: 1.5; }
    .cta-block { text-align: center; margin: 32px 0; }
    .btn-primary { display: inline-block; background: #C9A84C; color: #0A1628; text-decoration: none; padding: 16px 32px; border-radius: 4px; font-size: 16px; font-weight: bold; letter-spacing: 0.5px; margin: 0 8px 12px; }
    .btn-secondary { display: inline-block; background: transparent; color: #0A1628; text-decoration: none; padding: 14px 28px; border-radius: 4px; font-size: 15px; border: 2px solid #0A1628; margin: 0 8px 12px; }
    .signature { border-top: 1px solid #eee; margin-top: 32px; padding-top: 24px; }
    .signature img { width: 80px; border-radius: 50%; }
    .signature .name { color: #0A1628; font-size: 17px; font-weight: bold; margin: 8px 0 2px; }
    .signature .title { color: #888; font-size: 14px; margin: 0; }
    .ps { background: #f9f9f9; border-radius: 6px; padding: 16px 20px; margin-top: 20px; }
    .ps p { color: #555; font-size: 14px; font-style: italic; margin: 0; }
    .footer { background: #0A1628; padding: 24px 40px; text-align: center; }
    .footer p { color: rgba(255,255,255,0.5); font-size: 12px; margin: 4px 0; }
    .footer a { color: #C9A84C; text-decoration: none; }
    @media (max-width: 600px) {
      .body { padding: 24px 20px; }
      .header { padding: 28px 20px; }
      .btn-primary, .btn-secondary { display: block; margin: 0 0 12px; }
    }
  </style>
</head>
<body>
<div class="wrapper">
  <div class="header">
    <!-- Replace with actual logo -->
    <div style="color:#C9A84C; font-size:28px; font-weight:bold; letter-spacing:2px;">5Fs</div>
    <h1>The Collective</h1>
  </div>
  <div class="body">
    <h2>Welcome, [FIRST_NAME]. Your blueprint is ready.</h2>
    <p>I'm Quinn — and I'm glad you're here.</p>
    <p>You just took the first step toward living with reserves, not reservations. That means having enough — energy, money, meaning, connection, and faith — in every area of life that actually matters.</p>

    <div class="score-card">
      <h3>Your 5Fs Baseline Score</h3>
      <div class="score-row"><span class="score-label">🙏 Faith</span><span class="score-value">[FAITH_SCORE]/5</span></div>
      <div class="score-row"><span class="score-label">👨‍👩‍👧 Family & Friends</span><span class="score-value">[FAMILY_SCORE]/5</span></div>
      <div class="score-row"><span class="score-label">💰 Finance</span><span class="score-value">[FINANCE_SCORE]/5</span></div>
      <div class="score-row"><span class="score-label">💪 Fitness</span><span class="score-value">[FITNESS_SCORE]/5</span></div>
      <div class="score-row"><span class="score-label">🎯 Fulfillment</span><span class="score-value">[FULFILLMENT_SCORE]/5</span></div>
    </div>

    <div class="weakness-callout">
      <p>Your starting point: <strong>[WEAKEST_PILLAR]</strong> — that's where we focus first. Not a problem. A map.</p>
    </div>

    <p>The 5Fs isn't a journaling app. It's an operating system — built to help you score, track, and systematically improve every area that determines whether you're thriving or surviving.</p>

    <div class="steps">
      <div class="step">
        <div class="step-num">1</div>
        <div class="step-text">Confirm your email so you receive your daily exercises</div>
      </div>
      <div class="step">
        <div class="step-num">2</div>
        <div class="step-text">Download the 5Fs app — iOS and Android available</div>
      </div>
      <div class="step">
        <div class="step-num">3</div>
        <div class="step-text">Log your first daily score — takes 60 seconds</div>
      </div>
    </div>

    <div class="cta-block">
      <a href="[CONFIRM_EMAIL_LINK]" class="btn-primary">Confirm My Email</a>
      <a href="[APP_DOWNLOAD_LINK]" class="btn-secondary">Download the App</a>
    </div>

    <div class="signature">
      <p>Your first real exercise arrives tomorrow. It takes 5 minutes and reveals something you haven't stopped to see.</p>
      <p>Let's get to work.</p>
      <div class="name">Quinn Skierski</div>
      <div class="title">Founder, 5Fs Collective</div>
    </div>

    <div class="ps">
      <p>P.S. — Your weakest pillar gets the most attention first. That's how reserves are built — from the bottom up.</p>
    </div>
  </div>
  <div class="footer">
    <p>5Fs Collective | <a href="mailto:hello@the5fscollective.com">hello@the5fscollective.com</a></p>
    <p><a href="[UNSUBSCRIBE_LINK]">Unsubscribe</a> &nbsp;|&nbsp; <a href="[PREFERENCES_LINK]">Manage Preferences</a></p>
  </div>
</div>
</body>
</html>
```

---

## Email 2 — Core Values Exercise (Day 1)

### A/B Subject Lines
- **A:** "Discover Your Core Values (5-min exercise)"
- **B:** "What actually drives your decisions? (5-min test)"

### Plain-Text Version
```
Hey [FIRST_NAME],

Before you can improve any pillar, you need to know what you're building on.

That starts with core values.

Most people have never named them. They make decisions by feel — and then wonder why they feel off-track. Core values aren't a personality quiz. They're the operating rules your best self already runs by.

Here's the 5-minute exercise:

STEP 1 — SCAN THE LIST
Look at this list of values. Circle every word that feels true to you — not who you want to be, who you actually are when you're at your best.

Integrity | Faith | Family | Excellence | Service | Courage | Discipline | Freedom | Generosity | Growth | Loyalty | Impact | Health | Adventure | Creativity | Wisdom | Security | Community | Leadership | Simplicity

STEP 2 — NARROW TO 5
From your circled words, choose the 5 that feel non-negotiable. The ones that, if violated, make you feel wrong inside.

STEP 3 — RANK YOUR TOP 3
Which three would you refuse to compromise — even if it cost you money, status, or comfort?

STEP 4 — REPLY TO THIS EMAIL
Write back with your top 3 values. I read these personally. Your values will shape how we customize your 5Fs practice going forward.

This isn't an academic exercise. Every 5F pillar maps to values you already hold. When your life aligns with those values, you feel it. When it doesn't — you also feel it.

Tomorrow we go deep into [WEAKEST_PILLAR]. Come with your values in hand.

— Quinn

[REPLY WITH MY VALUES]

---
5Fs Collective | hello@the5fscollective.com
[Unsubscribe] | [Manage Preferences]
```

### HTML Template
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Discover Your Core Values</title>
  <style>
    body { margin: 0; padding: 0; background-color: #f4f4f4; font-family: Georgia, serif; }
    .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; }
    .header { background-color: #0A1628; padding: 28px 40px; text-align: center; }
    .header .logo { color: #C9A84C; font-size: 22px; font-weight: bold; letter-spacing: 2px; }
    .header .day-badge { display: inline-block; background: #C9A84C; color: #0A1628; font-size: 11px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; padding: 4px 12px; border-radius: 20px; margin-top: 8px; }
    .body { padding: 40px; }
    .body h2 { color: #0A1628; font-size: 24px; line-height: 1.3; margin: 0 0 20px; }
    .body p { color: #333333; font-size: 16px; line-height: 1.7; margin: 0 0 16px; }
    .exercise-block { background: #f8f8f8; border-radius: 8px; padding: 28px; margin: 24px 0; }
    .exercise-step { margin-bottom: 22px; }
    .exercise-step:last-child { margin-bottom: 0; }
    .step-header { color: #0A1628; font-size: 13px; font-weight: bold; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 10px; }
    .step-header span { color: #C9A84C; }
    .exercise-step p { color: #444; font-size: 15px; line-height: 1.6; margin: 0 0 10px; }
    .values-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
    .value-pill { background: #0A1628; color: #ffffff; font-size: 13px; padding: 5px 12px; border-radius: 20px; }
    .highlight-box { background: #0A1628; border-radius: 8px; padding: 20px 24px; margin: 20px 0; }
    .highlight-box p { color: #ffffff; font-size: 15px; margin: 0; line-height: 1.6; }
    .highlight-box strong { color: #C9A84C; }
    .cta-block { text-align: center; margin: 28px 0; }
    .btn-primary { display: inline-block; background: #C9A84C; color: #0A1628; text-decoration: none; padding: 16px 32px; border-radius: 4px; font-size: 16px; font-weight: bold; }
    .signature { border-top: 1px solid #eee; margin-top: 28px; padding-top: 20px; color: #333; font-size: 15px; }
    .signature .name { color: #0A1628; font-size: 16px; font-weight: bold; margin: 8px 0 2px; }
    .signature .title { color: #888; font-size: 13px; }
    .footer { background: #0A1628; padding: 20px 40px; text-align: center; }
    .footer p { color: rgba(255,255,255,0.5); font-size: 12px; margin: 4px 0; }
    .footer a { color: #C9A84C; text-decoration: none; }
    @media (max-width: 600px) {
      .body { padding: 24px 20px; }
      .values-grid { gap: 6px; }
    }
  </style>
</head>
<body>
<div class="wrapper">
  <div class="header">
    <div class="logo">5Fs Collective</div>
    <div class="day-badge">Day 1 Exercise</div>
  </div>
  <div class="body">
    <h2>Before we build — we need to know what you're building on.</h2>
    <p>Most people have never named their core values. They make decisions by feel — and then wonder why they feel off-track.</p>
    <p>Core values aren't a personality quiz. They're the operating rules your best self already runs by. Name them, and every 5F pillar becomes clearer.</p>

    <div class="exercise-block">
      <div class="exercise-step">
        <div class="step-header"><span>Step 1</span> — Scan the List</div>
        <p>Mentally circle every word that feels true to you. Not who you want to be — who you actually are at your best.</p>
        <div class="values-grid">
          <span class="value-pill">Integrity</span>
          <span class="value-pill">Faith</span>
          <span class="value-pill">Family</span>
          <span class="value-pill">Excellence</span>
          <span class="value-pill">Service</span>
          <span class="value-pill">Courage</span>
          <span class="value-pill">Discipline</span>
          <span class="value-pill">Freedom</span>
          <span class="value-pill">Generosity</span>
          <span class="value-pill">Growth</span>
          <span class="value-pill">Loyalty</span>
          <span class="value-pill">Impact</span>
          <span class="value-pill">Health</span>
          <span class="value-pill">Adventure</span>
          <span class="value-pill">Creativity</span>
          <span class="value-pill">Wisdom</span>
          <span class="value-pill">Security</span>
          <span class="value-pill">Community</span>
          <span class="value-pill">Leadership</span>
          <span class="value-pill">Simplicity</span>
        </div>
      </div>
      <div class="exercise-step">
        <div class="step-header"><span>Step 2</span> — Narrow to 5</div>
        <p>From your circled words, choose the 5 that feel non-negotiable — the ones that, if violated, make you feel wrong inside.</p>
      </div>
      <div class="exercise-step">
        <div class="step-header"><span>Step 3</span> — Rank Your Top 3</div>
        <p>Which three would you refuse to compromise — even if it cost you money, status, or comfort?</p>
      </div>
    </div>

    <div class="highlight-box">
      <p><strong>Step 4 — Reply to this email</strong> with your top 3 values. I read these personally. Your values shape how we build your 5Fs practice from here.</p>
    </div>

    <p>This isn't academic. When your life aligns with your core values, you feel it. When it doesn't — you also feel it. Now you'll know which is which.</p>
    <p>Tomorrow we go deep into <strong>[WEAKEST_PILLAR]</strong>. Come with your values in hand.</p>

    <div class="cta-block">
      <a href="mailto:hello@the5fscollective.com?subject=My Core Values" class="btn-primary">Reply With My Values →</a>
    </div>

    <div class="signature">
      <p>Building with you,</p>
      <div class="name">Quinn Skierski</div>
      <div class="title">Founder, 5Fs Collective</div>
    </div>
  </div>
  <div class="footer">
    <p>5Fs Collective | <a href="mailto:hello@the5fscollective.com">hello@the5fscollective.com</a></p>
    <p><a href="[UNSUBSCRIBE_LINK]">Unsubscribe</a> &nbsp;|&nbsp; <a href="[PREFERENCES_LINK]">Manage Preferences</a></p>
  </div>
</div>
</body>
</html>
```

---

## Email 3 — Pillar Deep Dive (Day 2, Personalized)

### A/B Subject Lines
- **A:** "Your [WEAKEST_PILLAR] is slipping — here's why"
- **B:** "The [WEAKEST_PILLAR] gap is costing you more than you think"

### Pillar Variations (Dynamic Content Blocks)

Each variation swaps in the [PILLAR_CONTENT] block based on `WEAKEST_PILLAR`.

---

**FAITH variant:**
> *"Trust in the Lord with all your heart, and do not lean on your own understanding." — Proverbs 3:5*
>
> A low Faith score doesn't mean you've lost faith. It usually means you've stopped feeding it. Faith is a daily practice, not a Sunday habit.
>
> **3 Action Steps:**
> 1. **Morning anchor (5 min):** Read one scripture before your first screen. Make it the first thing your mind takes in.
> 2. **Prayer with intention:** Stop generic prayers. Name one specific thing you're asking for. Specificity signals trust.
> 3. **Sabbath boundary:** Identify one thing this week you will not do — and trust that the work will hold. Rest is an act of faith.

**FAMILY & FRIENDS variant:**
> *"Two are better than one, because they have a good reward for their toil." — Ecclesiastes 4:9*
>
> A low Family score often signals one of two things: you're too busy, or you've let drift turn into distance. Both are fixable.
>
> **3 Action Steps:**
> 1. **The 3AM Test:** Write the names of 3 people who would answer at 3AM without question. If you can't name 3, that's the work.
> 2. **One intentional conversation:** This week, ask someone important to you: "What do you need from me right now?" Then listen for 3 minutes without fixing anything.
> 3. **Protect one block:** Add one recurring, non-negotiable family/friend block to your calendar this week. Treat it like a board meeting.

**FINANCE variant:**
> *"Dishonest money dwindles away, but whoever gathers money little by little makes it grow." — Proverbs 13:11*
>
> A low Finance score usually isn't a math problem. It's a systems problem. The goal is reserves — financial breathing room that gives you choices.
>
> **3 Action Steps:**
> 1. **Know your number:** What is your monthly essential spend? Write it down. If you don't know, that's your first action — find out by Friday.
> 2. **Open a Profit First account:** Even a simple savings account labeled "Profit" changes behavior. Move 1% of your next deposit in.
> 3. **Delete one subscription:** Review your bank statements for subscriptions you forgot about. Cut one today. That's $X/year back.

**FITNESS variant:**
> *"Do you not know that your bodies are temples of the Holy Spirit?" — 1 Corinthians 6:19*
>
> Fitness isn't about aesthetics. It's about capacity — the physical reserves that determine whether you can show up for everything else at full strength.
>
> **3 Action Steps:**
> 1. **Sleep first:** Track your sleep this week. 7 hours is the floor, not the ceiling. If you're averaging less, pick one thing to cut from after 9PM.
> 2. **Move once a day:** Not a workout — movement. A walk counts. 20 minutes daily beats 2-hour sessions twice a week.
> 3. **Hydration baseline:** Drink half your body weight in ounces of water daily for 7 days. Track it. You'll notice the shift by day 3.

**FULFILLMENT variant:**
> *"For we are God's handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do." — Ephesians 2:10*
>
> A low Fulfillment score is the most expensive problem in this list — because it means you're building something that doesn't align with why you're here.
>
> **3 Action Steps:**
> 1. **Name your 500-Year Goal:** What would you want to be still true about your life 500 years from now? Not your achievements — your impact. Write one sentence.
> 2. **Alignment audit:** List your top 5 time investments last week. Circle the ones that connect to your 500-Year Goal. How many circles did you draw?
> 3. **Do one thing only for joy:** This week, do one activity that has no ROI except that it makes you feel alive. Schedule it. Show up.

---

### Plain-Text Version (Template)
```
Hey [FIRST_NAME],

Your [WEAKEST_PILLAR] score was the lowest in your assessment. That's not a coincidence — it's a signal.

[PILLAR_SCRIPTURE]

[PILLAR_EXPLANATION — 3-4 sentences]

Here's what I want you to do this week — three specific actions for [WEAKEST_PILLAR]:

1. [ACTION_1]

2. [ACTION_2]

3. [ACTION_3]

This is the 5Fs methodology in motion: Learn → Align → Apply → Iterate.

You've learned where the gap is. You've named your values. Now you apply.

Starting today, score your 5Fs daily in the app. Even a 60-second check-in adds up to a real picture of your week by Sunday.

"Rate your 5Fs daily this week" is not optional. It's how reserves get built.

— Quinn

[OPEN THE APP + LOG TODAY'S SCORE]

---
5Fs Collective | hello@the5fscollective.com
[Unsubscribe] | [Manage Preferences]
```

### HTML Template
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your [WEAKEST_PILLAR] Deep Dive</title>
  <style>
    body { margin: 0; padding: 0; background-color: #f4f4f4; font-family: Georgia, serif; }
    .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; }
    .header { background-color: #0A1628; padding: 28px 40px; text-align: center; }
    .header .logo { color: #C9A84C; font-size: 22px; font-weight: bold; letter-spacing: 2px; }
    .pillar-badge { display: inline-block; background: #C9A84C; color: #0A1628; font-size: 12px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; padding: 5px 16px; border-radius: 20px; margin-top: 10px; }
    .body { padding: 40px; }
    .body h2 { color: #0A1628; font-size: 24px; line-height: 1.3; margin: 0 0 20px; }
    .body p { color: #333333; font-size: 16px; line-height: 1.7; margin: 0 0 16px; }
    .scripture-block { background: #0A1628; border-radius: 8px; padding: 24px; margin: 20px 0; text-align: center; }
    .scripture-block p { color: #C9A84C; font-size: 17px; font-style: italic; line-height: 1.6; margin: 0 0 8px; }
    .scripture-block .reference { color: rgba(255,255,255,0.6); font-size: 13px; font-style: normal; margin: 0; }
    .actions-block { background: #f8f8f8; border-radius: 8px; padding: 28px; margin: 24px 0; }
    .actions-block h3 { color: #0A1628; font-size: 14px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 20px; }
    .action-item { display: flex; align-items: flex-start; margin-bottom: 18px; }
    .action-item:last-child { margin-bottom: 0; }
    .action-num { background: #C9A84C; color: #0A1628; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: bold; flex-shrink: 0; margin-right: 14px; margin-top: 2px; }
    .action-content .action-title { color: #0A1628; font-size: 15px; font-weight: bold; margin: 0 0 4px; }
    .action-content .action-desc { color: #555; font-size: 14px; line-height: 1.5; margin: 0; }
    .method-strip { display: flex; justify-content: center; gap: 0; margin: 20px 0; text-align: center; }
    .method-step { flex: 1; padding: 12px 8px; background: #0A1628; color: #ffffff; font-size: 12px; letter-spacing: 1px; text-transform: uppercase; }
    .method-step:nth-child(2) { background: #1a2a44; }
    .method-step:nth-child(3) { background: #142038; }
    .method-step:nth-child(4) { background: #0d1830; }
    .method-step .arrow { color: #C9A84C; display: block; font-size: 16px; }
    .cta-block { text