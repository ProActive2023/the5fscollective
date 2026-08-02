// 5Fs Collective PWA — app.js v2
// Dashboard-first design with scored/unscored visual hierarchy,
// all 5 pillars (including Fulfillment), custom SVG icons, live date, and tap-to-rate CTA.

// ── Pillar definitions ──
const PILLARS = [
  {
    id: 'faith',
    name: 'Faith',
    color: '#D9B86A',
    soft: 'rgba(217,184,106,0.16)',
    prompt: 'How are you walking with God today?',
    definition: 'Walking with God. Time in Scripture, prayer, and obedience.'
  },
  {
    id: 'family',
    name: 'Family & Friends',
    color: '#C97B5C',
    soft: 'rgba(201,123,92,0.16)',
    prompt: 'How present have you been with the people entrusted to you?',
    definition: 'Presence and care for the relationships entrusted to you.'
  },
  {
    id: 'finance',
    name: 'Finance',
    color: '#8FA68E',
    soft: 'rgba(143,166,142,0.16)',
    prompt: 'Are you a good steward today?',
    definition: 'Stewardship, discipline, and long-term value creation.'
  },
  {
    id: 'fitness',
    name: 'Fitness',
    color: '#B8956E',
    soft: 'rgba(184,149,110,0.16)',
    prompt: 'How are you caring for the body you have been given?',
    definition: 'Caring for the body as a gift and as a tool for your calling.'
  },
  {
    id: 'fulfillment',
    name: 'Fulfillment',
    color: '#A8B8A5',
    soft: 'rgba(168,184,165,0.18)',
    prompt: 'Where is the work that is yours to do?',
    definition: 'Alignment between purpose, contribution, and daily action.'
  }
];

const RATING_LABELS = ['Needs attention', 'Tending', 'Steady', 'Strong', 'Thriving'];

const QUOTES = [
  { text: 'Commit to the LORD whatever you do, and he will establish your plans.', ref: 'Proverbs 16:3' },
  { text: 'A good man leaves an inheritance for his children\'s children.', ref: 'Proverbs 13:22' },
  { text: 'For I know the plans I have for you… plans to prosper you and not to harm you.', ref: 'Jeremiah 29:11' },
  { text: 'Whatever you do, work at it with all your heart, as working for the Lord.', ref: 'Colossians 3:23' },
  { text: 'Be strong and courageous. Do not be afraid; do not be discouraged.', ref: 'Joshua 1:9' },
  { text: 'Trust in the LORD with all your heart and lean not on your own understanding.', ref: 'Proverbs 3:5' },
  { text: 'I am the vine; you are the branches. Whoever abides in me bears much fruit.', ref: 'John 15:5' }
];

// ── SVG icon library ──
const ICONS = {
  faith: (color) => `
    <svg viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M24 42 C 24 36, 22 30, 24 22 C 26 14, 24 8, 26 4"/>
      <path d="M26 4 C 22 4, 22 9, 26 8"/>
      <path d="M22 22 C 14 20, 9 14, 12 8 C 18 8, 24 14, 22 22 Z" fill="${color}" fill-opacity="0.22"/>
      <path d="M22 22 L 14 10" stroke-width="1.05"/>
      <path d="M25 18 C 30 20, 34 24, 35 28"/>
      <circle cx="31" cy="30" r="2.2" fill="${color}" fill-opacity="0.32" stroke="none"/>
      <circle cx="36" cy="30" r="2.2" fill="${color}" fill-opacity="0.32" stroke="none"/>
      <circle cx="33.5" cy="34" r="2.2" fill="${color}" fill-opacity="0.32" stroke="none"/>
    </svg>`,

  family: (color) => `
    <svg viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="17" cy="20" r="9"/>
      <circle cx="31" cy="20" r="9"/>
      <circle cx="24" cy="32" r="9"/>
    </svg>`,

  finance: (color) => `
    <svg viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 10 L34 10 L32 22 a8 8 0 0 1 -16 0 Z"/>
      <line x1="24" y1="30" x2="24" y2="38"/>
      <line x1="17" y1="40" x2="31" y2="40"/>
      <circle cx="24" cy="17" r="1.4" fill="${color}" stroke="none"/>
    </svg>`,

  fitness: (color) => `
    <svg viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 38 L18 18 L25 28 L31 21 L43 38 Z"/>
      <path d="M12 38 Q16 32 19 33 T26 34 T34 31" stroke-dasharray="1.5 3"/>
      <line x1="31" y1="21" x2="31" y2="14"/>
      <path d="M31 14 L36 16 L31 18 Z" fill="${color}" stroke="none"/>
    </svg>`,

  fulfillment: (color) => `
    <svg viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="24" cy="40" rx="6" ry="3"/>
      <path d="M24 38 C 24 30, 18 26, 18 19 C 18 13, 24 11, 28 14 C 32 17, 30 22, 26 21"/>
      <path d="M24 30 C 18 30, 14 26, 14 22 C 18 22, 23 25, 24 30 Z" fill="${color}" fill-opacity="0.2"/>
    </svg>`
};

// Tab bar icons
const TAB_ICONS = {
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>`,
  trend: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>`,
  people: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>`
};

// ── State ──
let state = {
  tab: 'today',
  ratings: {},      // { pillarId: 1-5 }
  ratingPillar: null,  // pillarId being rated in the sheet
  sheetSelected: null  // value selected in the open sheet (not yet committed)
};

// ── Storage ──
const todayKey = () => new Date().toISOString().slice(0, 10);

function loadTodayRatings() {
  try {
    const history = JSON.parse(localStorage.getItem('5fs_history') || '{}');
    return history[todayKey()] || {};
  } catch { return {}; }
}

function saveTodayRatings(ratings) {
  try {
    const history = JSON.parse(localStorage.getItem('5fs_history') || '{}');
    history[todayKey()] = ratings;
    localStorage.setItem('5fs_history', JSON.stringify(history));
  } catch {}
}

function getStreak() {
  try {
    const history = JSON.parse(localStorage.getItem('5fs_history') || '{}');
    let streak = 0;
    const d = new Date();
    if (!history[todayKey()]) d.setDate(d.getDate() - 1);
    while (true) {
      const k = d.toISOString().slice(0, 10);
      if (!history[k]) break;
      streak++;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  } catch { return 0; }
}

// ── Date formatting ──
function formatLiveDate() {
  const now = new Date();
  const weekday = now.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase();
  const monthDay = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase();
  return `${weekday} · ${monthDay}`;
}

function getLiveTime() {
  const now = new Date();
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m}`;
}

function getStreakText(streak) {
  if (streak <= 0) return '';
  if (streak === 1) return '1 day of presence — beginning matters.';
  return `${streak} days of presence — quiet, steady work.`;
}

// ── Score helpers ──
function allRated() {
  return PILLARS.every(p => state.ratings[p.id] != null);
}

function totalScore() {
  return PILLARS.reduce((s, p) => s + (state.ratings[p.id] || 0), 0);
}

function getDailyQuote() {
  return QUOTES[new Date().getDay() % QUOTES.length];
}

// ── Rendering ──
function render() {
  const root = document.getElementById('app');
  if (!root) return;
  root.innerHTML = renderShell();
  attachEvents();
}

function renderShell() {
  const tab = state.tab;
  return `
    ${renderStatusBar()}
    <div class="scroll-content" id="scroll-area">
      ${tab === 'today' ? renderTodayTab() : renderPlaceholder(tab)}
    </div>
    ${renderTabBar()}
    ${state.ratingPillar ? renderRatingOverlay() : ''}
  `;
}

function renderStatusBar() {
  const time = getLiveTime();
  return `
    <div class="status-bar">
      <div class="status-time">${time}</div>
      <div class="status-icons">
        <svg viewBox="0 0 16 12" fill="currentColor">
          <rect x="0" y="7" width="3" height="5" rx="0.5"/>
          <rect x="4.5" y="4.5" width="3" height="7.5" rx="0.5"/>
          <rect x="9" y="2" width="3" height="10" rx="0.5"/>
          <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.3"/>
        </svg>
        <svg viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 2.4C5.2 2.4 2.7 3.5 1 5.4L2.4 6.8C3.7 5.3 5.7 4.4 8 4.4s4.3.9 5.6 2.4L15 5.4C13.3 3.5 10.8 2.4 8 2.4z"/>
          <path d="M8 5.6c-1.8 0-3.4.7-4.6 1.9L4.8 9c.9-.9 2.1-1.4 3.2-1.4s2.4.5 3.2 1.4l1.4-1.5C11.4 6.3 9.8 5.6 8 5.6z"/>
          <circle cx="8" cy="10" r="1.5"/>
        </svg>
        <svg viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="currentColor" stroke-opacity="0.4"/>
          <rect x="2" y="2" width="17" height="8" rx="1.5" fill="currentColor"/>
          <path d="M23 4v4a2 2 0 0 0 0-4z" fill="currentColor" fill-opacity="0.4"/>
        </svg>
      </div>
    </div>
  `;
}

function renderTodayTab() {
  const streak = getStreak();
  const streakText = getStreakText(streak);
  const rated = allRated();
  const q = getDailyQuote();

  return `
    <div class="greeting-block">
      <div class="greeting-date" id="live-date">${formatLiveDate()}</div>
      <div class="greeting-name">Good morning, <span class="name-italic">Quinn</span>.</div>
      ${streakText ? `<div class="greeting-streak">${streakText}</div>` : ''}
    </div>

    ${rated ? renderCompletionBanner(q) : renderAlignmentCard()}

    <div class="the-five">
      <div class="the-five-eyebrow">The Five</div>
      <div class="the-five-title">Your pillars today</div>
      <div class="pillar-list" id="pillar-list">
        ${PILLARS.map(p => renderPillarCard(p)).join('')}
      </div>
    </div>
  `;
}

function renderAlignmentCard() {
  const ratedCount = PILLARS.filter(p => state.ratings[p.id] != null).length;
  const remaining = 5 - ratedCount;

  if (ratedCount === 0) {
    return `
      <div class="alignment-card" id="alignment-card">
        <div class="alignment-eyebrow">Daily Alignment</div>
        <div class="alignment-body">Forty-five seconds.<br><em>Five pillars.</em></div>
        <button class="alignment-cta" id="begin-alignment-btn">Begin alignment →</button>
      </div>`;
  }

  return `
    <div class="alignment-card" id="alignment-card">
      <div class="alignment-eyebrow">Daily Alignment</div>
      <div class="alignment-body">${ratedCount} of 5 — <em>${remaining} remaining.</em></div>
      <button class="alignment-cta" id="begin-alignment-btn">Continue →</button>
    </div>`;
}

function renderCompletionBanner(q) {
  const score = totalScore();
  return `
    <div class="alignment-card all-rated">
      <div class="alignment-eyebrow">Check-in Complete</div>
      <div class="completion-banner" style="padding:0;background:none;border:none;border-radius:0;margin:0;gap:10px;align-items:flex-start;">
        <div class="completion-score">${score}<span style="font-size:16px;color:var(--fg-4);font-family:var(--font-sans);">/25</span></div>
        <div style="flex:1;">
          <div style="font-family:var(--font-serif);font-size:14px;font-style:italic;color:var(--fg-3);line-height:1.5;">"${q.text}"</div>
          <div style="font-family:var(--font-sans);font-size:10px;text-transform:uppercase;letter-spacing:0.16em;color:var(--gold-400);margin-top:6px;">${q.ref}</div>
        </div>
      </div>
    </div>`;
}

function renderPillarCard(pillar) {
  const rating = state.ratings[pillar.id];
  const isScored = rating != null;
  const statusClass = isScored ? 'scored' : 'unscored';
  const statusLabel = isScored ? RATING_LABELS[rating - 1] : 'Awaiting your attention';
  const statusLabelClass = isScored ? 'scored-label' : 'awaiting-label';

  return `
    <button class="pillar-card ${statusClass}" data-pillar="${pillar.id}" aria-label="Rate ${pillar.name}">
      <div class="pillar-tile" style="background:${pillar.soft};">
        ${ICONS[pillar.id](pillar.color)}
      </div>
      <div class="pillar-info">
        <div class="pillar-name">${pillar.name}</div>
        <div class="pillar-status ${statusLabelClass}">${statusLabel}</div>
      </div>
      <div class="pillar-right">
        ${isScored
          ? `<div class="pillar-score-num">${rating}</div>`
          : `<div class="pillar-score-dash">—</div>
             <div class="pillar-rate-hint">Rate →</div>`
        }
      </div>
    </button>`;
}

function renderRatingOverlay() {
  const pillar = PILLARS.find(p => p.id === state.ratingPillar);
  if (!pillar) return '';
  const current = state.sheetSelected;
  const canSubmit = current != null;

  return `
    <div class="rating-overlay" id="rating-overlay">
      <div class="rating-sheet">
        <div class="sheet-handle"></div>
        <button class="sheet-close" id="sheet-close-btn">✕</button>
        <div class="sheet-header">
          <div class="pillar-tile" style="background:${pillar.soft}; width:42px; height:42px; border-radius:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
            ${ICONS[pillar.id](pillar.color)}
          </div>
          <div class="sheet-pillar-name">${pillar.name}</div>
        </div>
        <div class="sheet-prompt">${pillar.prompt}</div>
        <div class="rating-circles">
          ${[1,2,3,4,5].map(n => `
            <button class="rating-btn${current === n ? ' active' : ''}"
              data-val="${n}"
              aria-label="${pillar.name} ${n} of 5"
              style="${current === n ? `--accent-color:${pillar.color}` : ''}">
              ${n}
            </button>`).join('')}
        </div>
        <div class="rating-scale-labels">
          <span>Needs attention</span>
          <span>Thriving</span>
        </div>
        <button class="sheet-submit${canSubmit ? ' enabled' : ''}" id="sheet-submit-btn">
          ${canSubmit ? `Save — ${RATING_LABELS[current - 1]}` : 'Choose a rating'}
        </button>
      </div>
    </div>`;
}

function renderTabBar() {
  const tabs = [
    { id: 'today',   label: 'Today',   icon: TAB_ICONS.sun },
    { id: 'trends',  label: 'Trends',  icon: TAB_ICONS.trend },
    { id: 'council', label: 'Council', icon: TAB_ICONS.people },
    { id: 'coaches', label: 'Coaches', icon: TAB_ICONS.search },
    { id: 'you',     label: 'You',     icon: TAB_ICONS.user }
  ];

  return `
    <nav class="tab-bar">
      ${tabs.map(t => `
        <button class="tab-btn${state.tab === t.id ? ' active' : ''}" data-tab="${t.id}">
          ${t.icon}
          <span>${t.label}</span>
        </button>`).join('')}
    </nav>`;
}

function renderPlaceholder(tab) {
  const labels = {
    trends: { title: 'Trends', sub: 'Your 7-day history and pillar averages. Coming soon.' },
    council: { title: 'Council', sub: 'Your accountability circle. Coming soon.' },
    coaches: { title: 'Coaches', sub: 'Connect with a 5Fs coach. Coming soon.' },
    you: { title: 'You', sub: 'Your profile and streak history. Coming soon.' }
  };
  const info = labels[tab] || { title: tab, sub: '' };
  return `
    <div class="placeholder-screen">
      <div class="placeholder-title">${info.title}</div>
      <div class="placeholder-sub">${info.sub}</div>
    </div>`;
}

// ── Event handling ──
function attachEvents() {
  // Tab navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.tab = btn.dataset.tab;
      state.ratingPillar = null;
      state.sheetSelected = null;
      render();
    });
  });

  // Pillar card tap → open rating sheet
  document.querySelectorAll('.pillar-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.pillar;
      state.ratingPillar = id;
      // Pre-select existing rating if present
      state.sheetSelected = state.ratings[id] != null ? state.ratings[id] : null;
      render();
      // Scroll to bottom smoothly so sheet renders fully visible
      const scrollArea = document.getElementById('scroll-area');
      if (scrollArea) scrollArea.scrollTop = scrollArea.scrollHeight;
    });
  });

  // "Begin alignment" / "Continue" button → open first unrated pillar
  const beginBtn = document.getElementById('begin-alignment-btn');
  if (beginBtn) {
    beginBtn.addEventListener('click', () => {
      const firstUnrated = PILLARS.find(p => state.ratings[p.id] == null);
      if (firstUnrated) {
        state.ratingPillar = firstUnrated.id;
        state.sheetSelected = null;
        render();
      }
    });
  }

  // Rating sheet close
  const closeBtn = document.getElementById('sheet-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      state.ratingPillar = null;
      state.sheetSelected = null;
      render();
    });
  }

  // Overlay background tap → close
  const overlay = document.getElementById('rating-overlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        state.ratingPillar = null;
        state.sheetSelected = null;
        render();
      }
    });
  }

  // Rating circle buttons
  document.querySelectorAll('.rating-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.sheetSelected = parseInt(btn.dataset.val);
      render();
    });
  });

  // Rating submit
  const submitBtn = document.getElementById('sheet-submit-btn');
  if (submitBtn && state.sheetSelected != null) {
    submitBtn.addEventListener('click', () => {
      if (state.sheetSelected == null) return;
      // Save rating
      state.ratings[state.ratingPillar] = state.sheetSelected;
      saveTodayRatings({ ...state.ratings });

      // Advance to next unrated pillar, or close
      const nextUnrated = PILLARS.find(p => state.ratings[p.id] == null);
      if (nextUnrated) {
        state.ratingPillar = nextUnrated.id;
        state.sheetSelected = null;
      } else {
        state.ratingPillar = null;
        state.sheetSelected = null;
      }
      render();
    });
  }
}

// ── Clock tick for live time ──
function startClock() {
  const tick = () => {
    const timeEl = document.querySelector('.status-time');
    if (timeEl) timeEl.textContent = getLiveTime();
    const dateEl = document.getElementById('live-date');
    if (dateEl) dateEl.textContent = formatLiveDate();
  };
  setInterval(tick, 30000); // update every 30s
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/app/sw.js').catch(() => {});
  }

  // Load today's saved ratings
  state.ratings = loadTodayRatings();

  render();
  startClock();
});
