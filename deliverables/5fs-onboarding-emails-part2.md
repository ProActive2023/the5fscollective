# 5Fs Onboarding Email Sequence — Part 2 (Emails 3–5 Continued)

---

## Email 3 — HTML Template (Continued)

```html
    /* continued from part 1 CSS */
    .cta-block { text-align: center; margin: 28px 0; }
    .btn-primary { display: inline-block; background: #C9A84C; color: #0A1628; text-decoration: none; padding: 16px 32px; border-radius: 4px; font-size: 16px; font-weight: bold; }
    .reminder { background: #FFF8E7; border-left: 4px solid #C9A84C; padding: 14px 18px; margin: 20px 0; border-radius: 0 4px 4px 0; }
    .reminder p { color: #0A1628; font-size: 14px; margin: 0; }
    .footer { background: #0A1628; padding: 20px 40px; text-align: center; }
    .footer p { color: rgba(255,255,255,0.5); font-size: 12px; margin: 4px 0; }
    .footer a { color: #C9A84C; text-decoration: none; }
```

HTML body inserts `[PILLAR_BADGE]`, `[PILLAR_SCRIPTURE]`, `[PILLAR_CONTENT]`, and `[ACTION_1..3]` via dynamic merge tags from your ESP (Klaviyo / ConvertKit / ActiveCampaign).

---

## Email 4 — Legacy & Family (Day 4)

### A/B Subject Lines
- **A:** "Build a 500-Year Legacy (Even If You Don't Think You Will)"
- **B:** "What will your grandchildren's grandchildren inherit from you?"

### Plain-Text Version
```
Hey [FIRST_NAME],

Most people plan for the weekend. A few plan for the year. Almost nobody plans for 500 years.

That's the gap.

Legacy isn't what you leave behind when you die. It's the trajectory you set while you're alive. The decisions you make today compound — for better or worse — across generations you'll never meet.

Here's what I know about the people who live the 5Fs at the highest level: they've answered the 500-Year Question.

THE 500-YEAR QUESTION:
"If everything I believed, built, and modeled were still true 500 years from now — what would that look like?"

Not your achievements. Not your net worth. Your values, your example, your family culture.

Take 5 minutes and write your answer. One paragraph. Keep it somewhere.

---

FAMILY VISION: THREE QUESTIONS TO START THE CONVERSATION

If you have a spouse or partner, these questions are designed to be asked together. Set aside 30 minutes — no phones, no kids, no agenda except the conversation.

1. "If we look back from age 80, what has to have happened for us to feel like we built something that mattered?"

2. "What do we want our kids (or the people who know us) to say about how we handled hard seasons?"

3. "What is one family tradition or practice we could start this year that builds the legacy we want?"

You don't need to solve anything in one conversation. You need to start the conversation.

Families who build legacy don't stumble into it. They design it.

— Quinn

[SHARE THIS EMAIL WITH YOUR SPOUSE/PARTNER]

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
  <title>Build a 500-Year Legacy</title>
  <style>
    body { margin: 0; padding: 0; background-color: #f4f4f4; font-family: Georgia, serif; }
    .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; }
    .header { background: linear-gradient(135deg, #0A1628 0%, #1a3a5c 100%); padding: 40px; text-align: center; }
    .header .logo { color: #C9A84C; font-size: 22px; font-weight: bold; letter-spacing: 2px; }
    .header .day-badge { display: inline-block; background: rgba(201,168,76,0.2); border: 1px solid #C9A84C; color: #C9A84C; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; padding: 4px 14px; border-radius: 20px; margin-top: 10px; }
    .header .hero-stat { color: #ffffff; font-size: 48px; font-weight: bold; margin: 20px 0 4px; line-height: 1; }
    .header .hero-label { color: rgba(255,255,255,0.6); font-size: 14px; letter-spacing: 2px; text-transform: uppercase; }
    .body { padding: 40px; }
    .body h2 { color: #0A1628; font-size: 24px; line-height: 1.3; margin: 0 0 20px; }
    .body p { color: #333333; font-size: 16px; line-height: 1.7; margin: 0 0 16px; }
    .question-block { background: #0A1628; border-radius: 8px; padding: 28px; margin: 24px 0; }
    .question-block h3 { color: #C9A84C; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 12px; }
    .question-block .big-q { color: #ffffff; font-size: 18px; line-height: 1.5; font-style: italic; margin: 0; }
    .divider-line { height: 1px; background: linear-gradient(90deg, transparent, #C9A84C, transparent); margin: 32px 0; }
    .conversation-block { background: #f8f8f8; border-radius: 8px; padding: 28px; margin: 24px 0; }
    .conversation-block h3 { color: #0A1628; font-size: 14px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 20px; }
    .conv-question { border-left: 3px solid #C9A84C; padding: 12px 16px; margin-bottom: 16px; background: #ffffff; border-radius: 0 6px 6px 0; }
    .conv-question .q-num { color: #C9A84C; font-size: 12px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; margin: 0 0 4px; }
    .conv-question .q-text { color: #0A1628; font-size: 15px; font-style: italic; line-height: 1.5; margin: 0; }
    .conviction-box { background: #0A1628; border-radius: 8px; padding: 20px 24px; margin: 20px 0; text-align: center; }
    .conviction-box p { color: #C9A84C; font-size: 16px; font-style: italic; margin: 0; }
    .cta-block { text-align: center; margin: 28px 0; }
    .btn-primary { display: inline-block; background: #C9A84C; color: #0A1628; text-decoration: none; padding: 16px 32px; border-radius: 4px; font-size: 16px; font-weight: bold; }
    .signature { border-top: 1px solid #eee; margin-top: 28px; padding-top: 20px; }
    .signature .name { color: #0A1628; font-size: 16px; font-weight: bold; margin: 8px 0 2px; }
    .signature .title { color: #888; font-size: 13px; }
    .footer { background: #0A1628; padding: 20px 40px; text-align: center; }
    .footer p { color: rgba(255,255,255,0.5); font-size: 12px; margin: 4px 0; }
    .footer a { color: #C9A84C; text-decoration: none; }
    @media (max-width: 600px) {
      .body { padding: 24px 20px; }
      .header { padding: 28px 20px; }
      .header .hero-stat { font-size: 36px; }
    }
  </style>
</head>
<body>
<div class="wrapper">
  <div class="header">
    <div class="logo">5Fs Collective</div>
    <div class="day-badge">Day 4 — Legacy</div>
    <div class="hero-stat">500</div>
    <div class="hero-label">Years. That's how far your decisions reach.</div>
  </div>
  <div class="body">
    <h2>Most people plan for the weekend. You're going to plan for 500 years.</h2>
    <p>Legacy isn't what you leave behind when you die. It's the trajectory you set while you're alive. Your decisions today compound — for better or worse — across generations you'll never meet.</p>
    <p>The people who live the 5Fs at the highest level have answered one question. Here it is:</p>

    <div class="question-block">
      <h3>The 500-Year Question</h3>
      <p class="big-q">"If everything I believed, built, and modeled were still true 500 years from now — what would that look like?"</p>
    </div>

    <p>Not your achievements. Not your net worth. Your values, your example, your family culture. Take 5 minutes and write your answer — one paragraph. Keep it somewhere you'll see it.</p>

    <div class="divider-line"></div>

    <div class="conversation-block">
      <h3>Family Conversation Starters</h3>
      <p style="color:#555; font-size:14px; margin: 0 0 16px;">Set aside 30 minutes with your spouse or partner. No phones, no agenda except this conversation.</p>

      <div class="conv-question">
        <div class="q-num">Question 1</div>
        <p class="q-text">"If we look back from age 80, what has to have happened for us to feel like we built something that mattered?"</p>
      </div>

      <div class="conv-question">
        <div class="q-num">Question 2</div>
        <p class="q-text">"What do we want our kids — or the people who know us — to say about how we handled hard seasons?"</p>
      </div>

      <div class="conv-question">
        <div class="q-num">Question 3</div>
        <p class="q-text">"What is one family tradition or practice we could start this year that builds the legacy we want?"</p>
      </div>
    </div>

    <div class="conviction-box">
      <p>"Families who build legacy don't stumble into it. They design it."</p>
    </div>

    <p>You don't need to solve everything tonight. You just need to start the conversation.</p>

    <div class="cta-block">
      <a href="[SHARE_LINK]" class="btn-primary">Share This With Your Spouse / Partner →</a>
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

## Email 5 — Community Invitation (Day 6)

### A/B Subject Lines
- **A:** "You're Ready for the 5Fs Collective Community"
- **B:** "Day 7 is tomorrow — here's where to share your score"

### Plain-Text Version
```
Hey [FIRST_NAME],

You've made it to Day 6.

In the last week, you've:
- Identified your weakest pillar
- Named your core values
- Taken 3 specific actions in [WEAKEST_PILLAR]
- Thought about the next 500 years
- (If you've been logging daily) seen your first real 5Fs trend

That's not nothing. That's a week of intentional living. Most people never do this.

Now you need accountability. Not a motivational quote. Real accountability — people who are doing the same work, who will notice when you go quiet, and who will celebrate when you break through.

That's the 5Fs Collective Community on Skool.

---

WHAT'S INSIDE:
- Weekly 5Fs score threads (post your numbers, see how others are building)
- Pillar-specific channels (get support where you actually need it)
- Live Q&A with Quinn (monthly)
- First access to new framework tools before anyone else
- Members who are building legacies alongside you

---

WHAT MEMBERS SAY:

"I'd been meaning to work on my [PILLAR] for two years. The community was the accountability I didn't know I needed. I hit a 4/5 in three weeks." — [MEMBER NAME], [CITY]

"Quinn's framework sounds simple until you try to live it for 30 days. The community made it stick." — [MEMBER NAME], [CITY]

"I shared my Day 7 score and someone DM'd me with the exact resource I needed. That's the ROI of community." — [MEMBER NAME], [CITY]

---

Tomorrow is Day 7. Share your score in the Skool community when you post it. Let the community see where you started. That's accountability.

The work you've done this week is the foundation. The community is where it compounds.

— Quinn

[JOIN THE SKOOL COMMUNITY]   [LOG MY DAY 7 SCORE]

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
  <title>You're Ready for the Community</title>
  <style>
    body { margin: 0; padding: 0; background-color: #f4f4f4; font-family: Georgia, serif; }
    .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; }
    .header { background-color: #0A1628; padding: 40px; text-align: center; }
    .header .logo { color: #C9A84C; font-size: 22px; font-weight: bold; letter-spacing: 2px; }
    .header .day-badge { display: inline-block; background: #C9A84C; color: #0A1628; font-size: 12px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; padding: 5px 16px; border-radius: 20px; margin-top: 10px; }
    .progress-bar { background: rgba(255,255,255,0.1); height: 6px; border-radius: 3px; margin: 20px 40px 0; }
    .progress-fill { background: #C9A84C; height: 6px; border-radius: 3px; width: 85%; }
    .progress-label { color: rgba(255,255,255,0.5); font-size: 11px; text-align: right; padding: 4px 40px 0; letter-spacing: 1px; }
    .body { padding: 40px; }
    .body h2 { color: #0A1628; font-size: 24px; line-height: 1.3; margin: 0 0 20px; }
    .body p { color: #333333; font-size: 16px; line-height: 1.7; margin: 0 0 16px; }
    .recap-list { background: #f8f8f8; border-radius: 8px; padding: 24px; margin: 20px 0; }
    .recap-item { display: flex; align-items: center; padding: 8px 0; border-bottom: 1px solid #eee; }
    .recap-item:last-child { border-bottom: none; }
    .check { color: #C9A84C; font-size: 18px; margin-right: 12px; flex-shrink: 0; }
    .recap-text { color: #333; font-size: 15px; }
    .community-callout { background: #0A1628; border-radius: 8px; padding: 28px; margin: 24px 0; }
    .community-callout h3 { color: #C9A84C; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 16px; }
    .community-feature { color: rgba(255,255,255,0.85); font-size: 15px; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
    .community-feature:last-child { border-bottom: none; }
    .community-feature::before { content: "→ "; color: #C9A84C; }
    .testimonials { margin: 24px 0; }
    .testimonial { background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 20px; margin-bottom: 14px; }
    .testimonial .quote { color: #333; font-size: 15px; font-style: italic; line-height: 1.6; margin: 0 0 12px; }
    .testimonial .attribution { display: flex; align-items: center; }
    .testimonial .avatar { width: 36px; height: 36px; background: #0A1628; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #C9A84C; font-size: 14px; font-weight: bold; margin-right: 10px; flex-shrink: 0; }
    .testimonial .member-name { color: #0A1628; font-size: 13px; font-weight: bold; }
    .testimonial .member-city { color: #888; font-size: 12px; }
    .day7-callout { background: #FFF8E7; border: 2px solid #C9A84C; border-radius: 8px; padding: 20px 24px; margin: 20px 0; text-align: center; }
    .day7-callout .day7-num { color: #C9A84C; font-size: 36px; font-weight: bold; line-height: 1; margin-bottom: 4px; }
    .day7-callout p { color: #0A1628; font-size: 15px; margin: 0; }
    .cta-block { text-align: center; margin: 28px 0; }
    .btn-primary { display: inline-block; background: #C9A84C; color: #0A1628; text-decoration: none; padding: 16px 28px; border-radius: 4px; font-size: 15px; font-weight: bold; margin: 0 6px 12px; }
    .btn-secondary { display: inline-block; background: transparent; color: #0A1628; text-decoration: none; padding: 14px 24px; border-radius: 4px; font-size: 14px; border: 2px solid #0A1628; margin: 0 6px 12px; }
    .signature { border-top: 1px solid #eee; margin-top: 28px; padding-top: 20px; }
    .signature .name { color: #0A1628; font-size: 16px; font-weight: bold; margin: 8px 0 2px; }
    .signature .title { color: #888; font-size: 13px; }
    .footer { background: #0A1628; padding: 20px 40px; text-align: center; }
    .footer p { color: rgba(255,255,255,0.5); font-size: 12px; margin: 4px 0; }
    .footer a { color: #C9A84C; text-decoration: none; }
    @media (max-width: 600px) {
      .body { padding: 24px 20px; }
      .header { padding: 28px 20px; }
      .progress-bar, .progress-label { margin-left: 20px; margin-right: 20px; padding-left: 20px; padding-right: 20px; }
      .btn-primary, .btn-secondary { display: block; margin: 0 0 12px; }
    }
  </style>
</head>
<body>
<div class="wrapper">
  <div class="header">
    <div class="logo">5Fs Collective</div>
    <div class="day-badge">Day 6 — Community</div>
    <div class="progress-bar"><div class="progress-fill"></div></div>
    <div class="progress-label">Week 1: 85% Complete</div>
  </div>
  <div class="body">
    <h2>You've done the work. Now it's time to do it with people.</h2>

    <div class="recap-list">
      <div class="recap-item"><span class="check">✓</span><span class="recap-text">Identified your weakest pillar: <strong>[WEAKEST_PILLAR]</strong></span></div>
      <div class="recap-item"><span class="check">✓</span><span class="recap-text">Named your core values</span></div>
      <div class="recap-item"><span class="check">✓</span><span class="recap-text">Took 3 specific actions in [WEAKEST_PILLAR]</span></div>
      <div class="recap-item"><span class="check">✓</span><span class="recap-text">Thought about your 500-Year legacy</span></div>
      <div class="recap-item"><span class="check">✓</span><span class="recap-text">Logged your daily 5Fs scores</span></div>
    </div>

    <p>That's a week of intentional living. Most people never do this. Now you need what every serious person needs to keep going: <strong>accountability.</strong></p>

    <div class="community-callout">
      <h3>Inside the 5Fs Collective on Skool</h3>
      <div class="community-feature">Weekly 5Fs score threads — post your numbers, track your trend</div>
      <div class="community-feature">Pillar-specific channels — get support where you need it most</div>
      <div class="community-feature">Live Q&A with Quinn — monthly, unfiltered</div>
      <div class="community-feature">First access to new framework tools before public release</div>
      <div class="community-feature">Members building legacies alongside you</div>
    </div>

    <div class="testimonials">
      <div class="testimonial">
        <p class="quote">"I'd been meaning to work on my [PILLAR] for two years. The community was the accountability I didn't know I needed. I hit 4/5 in three weeks."</p>
        <div class="attribution">
          <div class="avatar">JM</div>
          <div>
            <div class="member-name">[Member Name]</div>
            <div class="member-city">[City, State]</div>
          </div>
        </div>
      </div>
      <div class="testimonial">
        <p class="quote">"Quinn's framework sounds simple until you try to live it for 30 days. The community made it stick."</p>
        <div class="attribution">
          <div class="avatar">SR</div>
          <div>
            <div class="member-name">[Member Name]</div>
            <div class="member-city">[City, State]</div>
          </div>
        </div>
      </div>
      <div class="testimonial">
        <p class="quote">"I shared my Day 7 score and someone DM'd me with the exact resource I needed. That's the ROI of community."</p>
        <div class="attribution">
          <div class="avatar">TD</div>
          <div>
            <div class="member-name">[Member Name]</div>
            <div class="member-city">[City, State]</div>
          </div>
        </div>
      </div>
    </div>

    <div class="day7-callout">
      <div class="day7-num">7</div>
      <p>Tomorrow is Day 7. Share your score in the community. Let others see where you started. That's accountability in action.</p>
    </div>

    <div class="cta-block">
      <a href="[SKOOL_COMMUNITY_LINK]" class="btn-primary">Join the 5Fs Community →</a>
      <a href="[APP_LOG_LINK]" class="btn-secondary">Log My Day 7 Score</a>
    </div>

    <div class="signature">
      <p>See you on the other side,</p>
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

## Implementation Notes

### ESP Configuration (Klaviyo / ConvertKit / ActiveCampaign)

**Merge Tags Required:**
- `[FIRST_NAME]` — subscriber first name
- `[WEAKEST_PILLAR]` — pillar with lowest score (Faith / Family & Friends / Finance / Fitness / Fulfillment)
- `[FAITH_SCORE]`, `[FAMILY_SCORE]`, `[FINANCE_SCORE]`, `[FITNESS_SCORE]`, `[FULFILLMENT_SCORE]` — scores 1–5
- `[PILLAR_CONTENT]` — dynamic content block based on WEAKEST_PILLAR value
- `[PILLAR_SCRIPTURE]` — pillar-specific scripture
- `[CONFIRM_EMAIL_LINK]`, `[APP_DOWNLOAD_LINK]`, `[SKOOL_COMMUNITY_LINK]`, `[SHARE_LINK]`, `[APP_LOG_LINK]`
- `[UNSUBSCRIBE_LINK]`, `[PREFERENCES_LINK]`

**Trigger Logic:**
- Email 1: Immediately on signup / assessment completion
- Email 2: Day 1 at 8:00 AM user local time
- Email 3: Day 2 at 8:00 AM — dynamic content based on WEAKEST_PILLAR
- Email 4: Day 4 at 8:00 AM
- Email 5: Day 6 at 8:00 AM

**A/B Test Setup:**
- Split 50/50 on subject lines per email
- Winning subject determined at 1,000 sends or 7 days
- Primary metric: open rate (Email 1) / click rate (Emails 2-5)
