// 5Fs Collective PWA — app.js

const PILLARS = [
  { key: 'faith',       label: 'Faith',       emoji: '🙏' },
  { key: 'family',      label: 'Family',      emoji: '👨‍👩‍👧‍👦' },
  { key: 'finance',     label: 'Finance',     emoji: '💰' },
  { key: 'fitness',     label: 'Fitness',     emoji: '💪' },
  { key: 'fulfillment', label: 'Fulfillment', emoji: '✨' }
];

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

// ── Storage helpers ──
function todayKey() {
  return new Date().toISOString().slice(0,10);
}

function getHistory() {
  try { return JSON.parse(localStorage.getItem('5fs_history') || '{}'); } catch { return {}; }
}

function saveDay(scores) {
  const h = getHistory();
  h[todayKey()] = scores;
  localStorage.setItem('5fs_history', JSON.stringify(h));
}

function hasDoneToday() {
  return !!getHistory()[todayKey()];
}

function getStreak() {
  const h = getHistory();
  let streak = 0;
  const d = new Date();
  // If not done today, start checking from yesterday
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

function getDailyQuote() {
  return QUOTES[new Date().getDay() % QUOTES.length];
}

// ── Screen navigation ──
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ── Build check-in screen ──
function buildCheckin() {
  const list = document.getElementById('pillars-list');
  list.innerHTML = '';
  PILLARS.forEach(p => {
    const item = document.createElement('div');
    item.className = 'pillar-item';
    item.innerHTML = `
      <div class="pillar-label">
        <span class="pillar-name"><span class="pillar-emoji">${p.emoji}</span>${p.label}</span>
        <span class="pillar-score" id="score-${p.key}">5</span>
      </div>
      <input type="range" min="1" max="10" value="5" id="slider-${p.key}" aria-label="${p.label}">
    `;
    list.appendChild(item);
    const slider = item.querySelector(`#slider-${p.key}`);
    slider.addEventListener('input', () => {
      document.getElementById(`score-${p.key}`).textContent = slider.value;
      updateLiveTotal();
    });
  });
  updateLiveTotal();
}

function updateLiveTotal() {
  const total = PILLARS.reduce((s,p) => s + parseInt(document.getElementById(`slider-${p.key}`)?.value || 5), 0);
  document.getElementById('total-live').textContent = total + '/50';
}

function getCheckinScores() {
  const scores = {};
  PILLARS.forEach(p => {
    scores[p.key] = parseInt(document.getElementById(`slider-${p.key}`).value);
  });
  return scores;
}

// ── Build result screen ──
function buildResult(scores) {
  const total = PILLARS.reduce((s,p) => s + (scores[p.key] || 0), 0);
  document.getElementById('result-score').textContent = total;

  const breakdown = document.getElementById('result-breakdown');
  breakdown.innerHTML = PILLARS.map(p => `
    <div class="breakdown-row">
      <span class="breakdown-name">${p.emoji} ${p.label}</span>
      <span class="breakdown-val">${scores[p.key]}/10</span>
    </div>
  `).join('');

  const streak = getStreak();
  document.getElementById('streak-display').textContent = streak > 0
    ? `🔥 ${streak} day streak${streak === 1 ? '' : '!'}`
    : '🌱 Start your streak today!';

  const q = getDailyQuote();
  document.getElementById('quote-text').textContent = `"${q.text}"`;
  document.getElementById('quote-ref').textContent = `— ${q.ref}`;
}

// ── Build history screen ──
function buildHistory() {
  const days = getLast7();
  const maxTotal = 50;
  const chartEl = document.getElementById('bar-chart');
  chartEl.innerHTML = days.map(d => {
    const pct = d.total ? Math.max(8, Math.round((d.total / maxTotal) * 100)) : 8;
    const isEmpty = !d.total;
    return `
      <div class="bar-col">
        <span class="bar-score">${d.total || ''}</span>
        <div class="bar-fill${d.isToday ? ' today' : ''}${isEmpty ? ' empty' : ''}"
             style="height:${pct}%"></div>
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

// ── Streak badge on lock screen ──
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
    document.getElementById('lock-title').textContent = 'Check-in Complete ✓';
    document.getElementById('lock-sub').textContent = 'You\'ve already rated your 5Fs today. View your history or share your score.';
    document.getElementById('lock-begin-btn').textContent = 'View My Score';
  }
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/app/sw.js').catch(() => {});
  }

  updateLockScreen();
  buildCheckin();

  // Lock screen begin
  document.getElementById('lock-begin-btn').addEventListener('click', () => {
    if (hasDoneToday()) {
      const h = getHistory();
      buildResult(h[todayKey()]);
      showScreen('screen-result');
    } else {
      showScreen('screen-checkin');
    }
  });

  // Lock screen → history
  document.getElementById('lock-history-btn')?.addEventListener('click', () => {
    buildHistory();
    showScreen('screen-history');
  });

  // Submit check-in
  document.getElementById('submit-btn').addEventListener('click', () => {
    const scores = getCheckinScores();
    saveDay(scores);
    buildResult(scores);
    showScreen('screen-result');
  });

  // Result → history
  document.getElementById('view-history-btn').addEventListener('click', () => {
    buildHistory();
    showScreen('screen-history');
  });

  // Result → share to Skool
  document.getElementById('share-skool-btn').addEventListener('click', () => {
    const h = getHistory();
    const scores = h[todayKey()];
    const total = scores ? PILLARS.reduce((s,p) => s + (scores[p.key]||0), 0) : 0;
    const streak = getStreak();
    const text = `My 5Fs score today: ${total}/50 🔥 ${streak} day streak!\n🙏 Faith: ${scores?.faith||0} | 👨‍👩‍👧‍👦 Family: ${scores?.family||0} | 💰 Finance: ${scores?.finance||0} | 💪 Fitness: ${scores?.fitness||0} | ✨ Fulfillment: ${scores?.fulfillment||0}\n\nJoin me: the5fscollective.com`;
    if (navigator.share) {
      navigator.share({ title: '5Fs Daily Score', text }).catch(() => {});
    } else {
      window.open('https://www.skool.com/5fs-collective', '_blank');
    }
  });

  // History → check in
  document.getElementById('history-checkin-btn')?.addEventListener('click', () => {
    buildCheckin();
    showScreen('screen-checkin');
  });

  // History → back
  document.getElementById('history-back-btn')?.addEventListener('click', () => {
    showScreen('screen-lock');
    updateLockScreen();
  });

  // Result → back to lock
  document.getElementById('result-back-btn')?.addEventListener('click', () => {
    showScreen('screen-lock');
    updateLockScreen();
  });
});
