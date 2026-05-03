// 5Fs Collective PWA — app.js (1-5 emoji rating)

const PILLARS = [
  { key: 'faith',       label: 'Faith',       emoji: '🙏', rating: '🙏' },
  { key: 'family',      label: 'Family',      emoji: '👨‍👩‍👧‍👦', rating: '❤️' },
  { key: 'finance',     label: 'Finance',     emoji: '💰', rating: '⭐' },
  { key: 'fitness',     label: 'Fitness',     emoji: '💪', rating: '💪' },
  { key: 'fulfillment', label: 'Fulfillment', emoji: '✨', rating: '✨' }
];

const MAX_PER = 5;
const MAX_TOTAL = PILLARS.length * MAX_PER; // 25

const QUOTES = [
  { text: 'Commit to the LORD whatever you do, and he will establish your plans.', ref: 'Proverbs 16:3' },
  { text: 'A good man leaves an inheritance for his children\'s children.', ref: 'Proverbs 13:22' },
  { text: 'For I know the plans I have for you... plans to prosper you and not to harm you.', ref: 'Jeremiah 29:11' },
  { text: 'She is clothed with strength and dignity; she can laugh at the days to come.', ref: 'Proverbs 31:25' },
  { text: 'Whatever you do, work at it with all your heart, as working for the Lord.', ref: 'Colossians 3:23' },
  { text: 'Be strong and courageous. Do not be afraid; do not be discouraged.', ref: 'Joshua 1:9' },
  { text: 'Trust in the LORD with all your heart and lean not on your own understanding.', ref: 'Proverbs 3:5' }
];

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// ── Storage ──
const todayKey = () => new Date().toISOString().slice(0,10);
const getHistory = () => { try { return JSON.parse(localStorage.getItem('5fs_history') || '{}'); } catch { return {}; } };
const saveDay = (scores) => { const h = getHistory(); h[todayKey()] = scores; localStorage.setItem('5fs_history', JSON.stringify(h)); };
const hasDoneToday = () => !!getHistory()[todayKey()];

function getStreak() {
  const h = getHistory();
  let streak = 0;
  const d = new Date();
  if (!h[todayKey()]) d.setDate(d.getDate() - 1);
  while (true) {
    const k = d.toISOString().slice(0,10);
    if (!h[k]) break;
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function getLast7() {
  const h = getHistory();
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = d.toISOString().slice(0,10);
    const dayName = DAYS[d.getDay()];
    const isToday = i === 0;
    if (h[k]) {
      const total = PILLARS.reduce((s, p) => s + (h[k][p.key] || 0), 0);
      days.push({ date: k, total, dayName, isToday, scores: h[k] });
    } else {
      days.push({ date: k, total: 0, dayName, isToday, scores: null });
    }
  }
  return days;
}

function getPillarAverages() {
  const h = getHistory();
  const entries = Object.values(h).slice(-7);
  if (!entries.length) return PILLARS.map(p => ({ ...p, avg: 0 }));
  return PILLARS.map(p => {
    const vals = entries.map(e => e[p.key] || 0);
    const avg = vals.reduce((a,b) => a+b, 0) / vals.length;
    return { ...p, avg: Math.round(avg * 10) / 10 };
  });
}

const getDailyQuote = () => QUOTES[new Date().getDay() % QUOTES.length];

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ── Build check-in screen with emoji rating ──
let currentScores = {};

function buildCheckin() {
  currentScores = {};
  PILLARS.forEach(p => currentScores[p.key] = 0);

  const list = document.getElementById('pillars-list');
  list.innerHTML = '';
  PILLARS.forEach(p => {
    const item = document.createElement('div');
    item.className = 'pillar-item';
    item.innerHTML = `
      <div class="pillar-label">
        <span class="pillar-name"><span class="pillar-emoji">${p.emoji}</span>${p.label}</span>
        <span class="pillar-score" id="score-${p.key}">—</span>
      </div>
      <div class="rating-row" data-key="${p.key}" data-emoji="${p.rating}">
        ${[1,2,3,4,5].map(n => `<button type="button" class="rate-btn" data-val="${n}" aria-label="${p.label} ${n} of 5">${p.rating}</button>`).join('')}
      </div>
    `;
    list.appendChild(item);
  });

  // Bind events
  document.querySelectorAll('.rating-row').forEach(row => {
    const key = row.dataset.key;
    row.querySelectorAll('.rate-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.val);
        currentScores[key] = val;
        // Highlight buttons up to val
        row.querySelectorAll('.rate-btn').forEach((b, i) => {
          b.classList.toggle('active', i < val);
        });
        document.getElementById(`score-${key}`).textContent = `${val}/5`;
        updateLiveTotal();
      });
    });
  });

  updateLiveTotal();
}

function updateLiveTotal() {
  const total = Object.values(currentScores).reduce((a,b) => a+(b||0), 0);
  document.getElementById('total-live').textContent = `${total}/${MAX_TOTAL}`;

  // Enable submit only when all 5 are rated
  const allRated = PILLARS.every(p => currentScores[p.key] > 0);
  const btn = document.getElementById('submit-btn');
  btn.disabled = !allRated;
  btn.textContent = allRated ? 'Submit My 5Fs' : `Rate All 5 (${Object.values(currentScores).filter(v => v > 0).length}/5)`;
}

// ── Result screen ──
function buildResult(scores) {
  const total = PILLARS.reduce((s,p) => s + (scores[p.key] || 0), 0);
  document.getElementById('result-score').textContent = total;
  document.getElementById('result-max').textContent = `out of ${MAX_TOTAL}`;

  const breakdown = document.getElementById('result-breakdown');
  breakdown.innerHTML = PILLARS.map(p => {
    const v = scores[p.key];
    const filled = p.rating.repeat(v);
    const empty = '·'.repeat(MAX_PER - v);
    return `
      <div class="breakdown-row">
        <span class="breakdown-name">${p.emoji} ${p.label}</span>
        <span class="breakdown-emoji">${filled}<span style="opacity:0.3">${empty}</span></span>
      </div>
    `;
  }).join('');

  const streak = getStreak();
  document.getElementById('streak-display').textContent = streak > 0
    ? `🔥 ${streak} day streak${streak === 1 ? '' : '!'}`
    : '🌱 Start your streak today!';

  const q = getDailyQuote();
  document.getElementById('quote-text').textContent = `"${q.text}"`;
  document.getElementById('quote-ref').textContent = `— ${q.ref}`;
}

// ── History ──
function buildHistory() {
  const days = getLast7();
  const chartEl = document.getElementById('bar-chart');
  chartEl.innerHTML = days.map(d => {
    const pct = d.total ? Math.max(8, Math.round((d.total / MAX_TOTAL) * 100)) : 8;
    const isEmpty = !d.total;
    return `
      <div class="bar-col">
        <span class="bar-score">${d.total || ''}</span>
        <div class="bar-fill${d.isToday ? ' today' : ''}${isEmpty ? ' empty' : ''}" style="height:${pct}%"></div>
        <span class="bar-day">${d.dayName}</span>
      </div>
    `;
  }).join('');

  const avgs = getPillarAverages();
  const avgsEl = document.getElementById('averages-grid');
  avgsEl.innerHTML = avgs.map(p => `
    <div class="avg-card">
      <div class="avg-emoji">${p.emoji}</div>
      <div class="avg-val">${p.avg || '—'}</div>
      <div class="avg-label">${p.label}</div>
    </div>
  `).join('');

  const checkinBtn = document.getElementById('history-checkin-btn');
  checkinBtn.style.display = hasDoneToday() ? 'none' : 'block';
}

// ── Lock screen ──
function updateLockScreen() {
  const streak = getStreak();
  const badge = document.getElementById('lock-streak-badge');
  if (streak > 0) {
    badge.textContent = `🔥 ${streak} Day Streak`;
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
  if (hasDoneToday()) {
    document.getElementById('lock-title').innerHTML = 'Check-in<br>Complete ✓';
    document.getElementById('lock-sub').textContent = 'You\'ve already rated your 5Fs today. View your score or check history.';
    document.getElementById('lock-begin-btn').textContent = 'View My Score';
  } else {
    document.getElementById('lock-title').innerHTML = 'Rate Your 5Fs<br>to Start Your Day';
    document.getElementById('lock-sub').innerHTML = 'Faith. Family. Finance. Fitness. Fulfillment.<br>10 seconds. Total honesty.';
    document.getElementById('lock-begin-btn').textContent = 'Begin Check-in';
  }
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/app/sw.js').catch(() => {});
  }

  updateLockScreen();
  buildCheckin();

  document.getElementById('lock-begin-btn').addEventListener('click', () => {
    if (hasDoneToday()) {
      buildResult(getHistory()[todayKey()]);
      showScreen('screen-result');
    } else {
      showScreen('screen-checkin');
    }
  });

  document.getElementById('lock-history-btn')?.addEventListener('click', () => {
    buildHistory();
    showScreen('screen-history');
  });

  document.getElementById('submit-btn').addEventListener('click', () => {
    const allRated = PILLARS.every(p => currentScores[p.key] > 0);
    if (!allRated) return;
    saveDay({...currentScores});
    buildResult(currentScores);
    showScreen('screen-result');
  });

  document.getElementById('view-history-btn').addEventListener('click', () => {
    buildHistory();
    showScreen('screen-history');
  });

  document.getElementById('share-skool-btn').addEventListener('click', () => {
    const scores = getHistory()[todayKey()];
    const total = scores ? PILLARS.reduce((s,p) => s + (scores[p.key]||0), 0) : 0;
    const streak = getStreak();
    const lines = PILLARS.map(p => `${p.emoji} ${p.label}: ${p.rating.repeat(scores?.[p.key]||0)}`).join('\n');
    const text = `My 5Fs Today: ${total}/${MAX_TOTAL} 🔥 ${streak} day streak!\n\n${lines}\n\nJoin me: the5fscollective.com`;
    if (navigator.share) {
      navigator.share({ title: '5Fs Daily Score', text }).catch(() => {});
    } else {
      window.open('https://www.skool.com/5fs-collective', '_blank');
    }
  });

  document.getElementById('history-checkin-btn')?.addEventListener('click', () => {
    buildCheckin();
    showScreen('screen-checkin');
  });

  document.getElementById('history-back-btn')?.addEventListener('click', () => {
    showScreen('screen-lock');
    updateLockScreen();
  });

  document.getElementById('result-back-btn')?.addEventListener('click', () => {
    showScreen('screen-lock');
    updateLockScreen();
  });
});
