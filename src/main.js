import './style.css';
import { lessons } from './lessons.js';

const paths = {
  spark: '<path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7Z"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/>',
  chat: '<path d="M21 11a9 9 0 0 1-9 9H4l-3 2 2-6a9 9 0 1 1 18-5Z"/><path d="M7 9h9M7 13h6"/>',
  wand: '<path d="m4 20 12-12 4 4L8 24Zm10-10 4 4M5 2v6M2 5h6m12-5v5m-2.5-2.5h5"/>',
  bulb: '<path d="M9 18h6m-5 3h4M8 14a7 7 0 1 1 8 0l-1 2H9Z"/>',
  book: '<path d="M12 5v16m0-16C8 2 4 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-2-10 1Z"/>',
  gift: '<path d="M3 9h18v5H3zm2 5v8h14v-8M12 9v13m0-13C3 10 4 1 8 3c3 1 4 6 4 6Zm0 0c9 1 8-8 4-6-3 1-4 6-4 6Z"/>',
  tag: '<path d="M3 3h8l10 10-8 8L3 11Z"/><circle cx="7.5" cy="7.5" r="1"/>',
  bug: '<path d="M8 7h8v8a4 4 0 0 1-8 0Zm1-3 3 3 3-3M3 9h5m8 0h5M3 15h5m8 0h5M5 21l4-3m6 0 4 3M12 8v10"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  heart: '<path d="M20 5c-3-3-7-1-8 1-1-2-5-4-8-1-5 5 2 10 8 15 6-5 13-10 8-15Z"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
};
const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
const storageKey = 'copilot-countdown-completed-v1';
let completed = new Set();
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(saved)) completed = new Set(saved.filter(day => Number.isInteger(day) && day >= 1 && day <= 31));
} catch { storageAvailable = false; }
let preview = false;
let filter = 'all';
let activeDay = null;
let calendarDate = '';
const today = () => new Date();
const calendarYear = () => today().getFullYear();
const availableDays = () => today().getMonth() === 11 ? today().getDate() : 0;
const isUnlocked = day => preview || day <= availableDays();

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="./" aria-label="Copilot Countdown home"><span class="brand-icon">${icon('gift')}</span><span>copilot<span class="brand-light">countdown</span></span></a>
    <nav aria-label="Main navigation"><button class="text-button" id="how-button">How it works</button><a class="github-link" href="https://github.com/features/copilot" target="_blank" rel="noopener noreferrer">${icon('code')} Meet GitHub Copilot <span aria-hidden="true">↗</span></a></nav>
  </header>
  <main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy"><div class="eyebrow"><span class="tiny-star">✳</span> A LITTLE LEARNING. A BRIGHTER NEW YEAR.</div>
        <h1 id="hero-title">Small steps.<br>Big <em>possibilities.</em><span class="heading-star" aria-hidden="true">✧</span></h1>
        <p>Unwrap a little GitHub Copilot magic, every day in December.<br class="desktop-break"> 31 bite-sized tips and challenges. A more confident you.</p>
        <div class="hero-notes"><span>${icon('check')} Beginner-friendly</span><span>${icon('check')} 5–15 minutes a day</span><span>${icon('check')} Free to explore</span></div>
      </div>
      <div class="countdown-card">
        <span class="card-spark spark-one" aria-hidden="true">✧</span><span class="card-spark spark-two" aria-hidden="true">✦</span>
        <div class="countdown-eyebrow">THE NEXT CHAPTER STARTS IN</div>
        <div class="countdown" role="timer" aria-label="Time until New Year"><div><strong id="count-days">--</strong><span>DAYS</span></div><b>:</b><div><strong id="count-hours">--</strong><span>HOURS</span></div><b>:</b><div><strong id="count-minutes">--</strong><span>MINS</span></div></div>
        <div class="countdown-caption">A new year. A few new superpowers.</div>
        <div class="winter-scene" aria-hidden="true"><span class="scene-star">✧</span><svg viewBox="0 0 360 95" fill="none"><path d="M0 85Q80 65 160 85T360 82" stroke="#719784"/><path d="m257 11-22 28h13l-25 28h22l-14 17h57l-14-17h20l-24-28h12Z" fill="#35634e" stroke="#99b69a"/><path d="M260 83v10M257 0v8m-4-4h8" stroke="#e8cd90"/><rect x="62" y="57" width="33" height="28" rx="2" fill="#e6c88d"/><path d="M78 57v28M60 64h37m-19-7c-24-1-12-19 0 0 13-20 23-1 0 0" stroke="#174d3c"/><rect x="103" y="68" width="24" height="20" rx="2" fill="#9bb39a"/><path d="M115 68v20m-14-13h28" stroke="#174d3c"/><path d="m183 46 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#e8cd90"/></svg></div>
      </div>
    </section>
    <section class="calendar-section" aria-labelledby="calendar-title">
      <div class="section-heading"><div><div class="eyebrow muted">YOUR DAILY DOSE OF POSSIBILITY</div><h2 id="calendar-title">A December to remember <span aria-hidden="true">✴</span></h2><p>One day. One new skill. Open a door and see where it takes you.</p></div><span class="month-tag">${icon('gift')} DECEMBER <span id="calendar-year"></span></span></div>
      <div class="calendar-layout">
        <div class="calendar-main"><div class="calendar-toolbar"><div class="tabs" role="group" aria-label="Filter calendar"><button id="all-filter" class="tab active" aria-pressed="true">All days <span>31</span></button><button id="completed-filter" class="tab" aria-pressed="false">Completed <span id="completed-count">0</span></button></div><button id="today-button" class="today-button">Jump to today ${icon('arrow')}</button></div>
          <div class="calendar-grid" id="calendar-grid"></div><p class="calendar-footnote">${icon('lock')} A new door opens each day in December, in your local time. No falling behind — past days stay open.</p>
        </div>
        <aside class="journey" aria-labelledby="journey-title"><div class="journey-heading"><span class="eyebrow muted">LOOK AT YOU GROW</span>${icon('spark')}</div><h3 id="journey-title">Your December journey</h3>
          <div class="progress-ring" id="progress-ring"><div><strong id="progress-number">0<span>/ 31</span></strong><span>little wins</span></div></div><p class="progress-message" id="progress-message">Every expert was once a beginner.<br>Your first little win is waiting.</p>
          <div class="chapter-list"><div><span class="chapter-dot sage"></span><span>The basics<small>Days 1–7</small></span><span class="chapter-count" data-start="1" data-end="7"></span></div><div><span class="chapter-dot gold"></span><span>Everyday magic<small>Days 8–14</small></span><span class="chapter-count" data-start="8" data-end="14"></span></div><div><span class="chapter-dot rose"></span><span>Build with confidence<small>Days 15–21</small></span><span class="chapter-count" data-start="15" data-end="21"></span></div><div><span class="chapter-dot lavender"></span><span>Make it yours<small>Days 22–28</small></span><span class="chapter-count" data-start="22" data-end="28"></span></div><div><span class="chapter-dot dark"></span><span>The grand finale<small>Days 29–31</small></span><span class="chapter-count" data-start="29" data-end="31"></span></div></div>
          <div class="preview-box">${icon('gift')}<h4>A little too curious?</h4><p>No need to shake the presents.<br>You can take a peek ahead.</p><label class="preview-control"><input type="checkbox" id="preview-toggle"><span class="switch" aria-hidden="true"></span> Explore all days</label></div>
          <p class="save-note" id="save-note">${icon('check')} Progress saved on this device</p>
        </aside>
      </div>
    </section>
    <section class="bottom-note"><span class="bottom-spark" aria-hidden="true">✳</span><div><h3>You don’t have to know it all to start.</h3><p>Bring your curiosity. Make a few mistakes. Build something that makes you smile.</p></div><span class="note-doodle" aria-hidden="true">↗</span></section>
  </main>
  <footer><a class="brand footer-brand" href="./">${icon('spark')} A little learning goes a long way.</a><span>Made for curious minds. Not affiliated with GitHub.</span><a href="https://docs.github.com/en/copilot" target="_blank" rel="noopener noreferrer">Copilot docs ↗</a></footer>
  <dialog id="lesson-dialog" aria-labelledby="dialog-title"><button class="close-button" aria-label="Close dialog">×</button><div id="dialog-content"></div></dialog>
  <div class="toast" id="toast" role="status"></div>
`;

const grid = document.querySelector('#calendar-grid');
const dialog = document.querySelector('#lesson-dialog');
function render() {
  document.querySelector('#calendar-year').textContent = calendarYear();
  const visible = lessons.filter(lesson => filter === 'all' || completed.has(lesson.day));
  grid.innerHTML = visible.length ? visible.map(lesson => {
    const done = completed.has(lesson.day);
    const unlocked = isUnlocked(lesson.day);
    const current = lesson.day === availableDays();
    return `<button class="day-card ${done ? 'done' : ''} ${current ? 'current' : ''} ${!unlocked ? 'locked' : ''}" data-day="${lesson.day}" aria-label="December ${lesson.day}: ${lesson.title}. ${done ? 'Completed' : !unlocked ? 'Locked' : 'Available'}"${current ? ' aria-current="date"' : ''}>
      <span class="day-top"><span>DEC</span>${done ? icon('check') : current ? '<span class="today-label">TODAY</span>' : !unlocked ? icon('lock') : '<span class="available-dot"></span>'}</span>
      <strong class="day-number">${String(lesson.day).padStart(2, '0')}</strong>
      <span class="day-art art-${lesson.icon}">${icon(lesson.icon)}</span>
      <span class="day-title">${lesson.title}</span><span class="day-status">${done ? 'Completed' : !unlocked ? `Opens Dec ${lesson.day}` : current ? 'Let’s unwrap this →' : 'Open your lesson →'}</span></button>`;
  }).join('') : '<div class="empty-state"><h3>Your little wins will live here.</h3><p>Open an available day and finish a challenge to get started.</p><button class="primary-button" id="browse-days">Explore the calendar</button></div>';
  document.querySelector('#completed-count').textContent = completed.size;
  document.querySelector('#progress-number').innerHTML = `${completed.size}<span>/ 31</span>`;
  document.querySelector('#progress-ring').style.setProperty('--progress', `${completed.size / 31 * 100}%`);
  document.querySelector('#progress-message').innerHTML = completed.size === 31 ? '31 little wins. Look how far you’ve come!<br>Here’s to a year of possibilities.' : completed.size ? 'A little more confident, one day at a time.<br>Keep that curiosity going.' : 'Every expert was once a beginner.<br>Your first little win is waiting.';
  document.querySelectorAll('.chapter-count').forEach(el => {
    const { start, end } = el.dataset;
    el.textContent = `${[...completed].filter(day => day >= +start && day <= +end).length}/${+end - +start + 1}`;
  });
  document.querySelector('#today-button').hidden = !availableDays();
  document.querySelector('#save-note').innerHTML = storageAvailable
    ? `${icon('check')} Progress saved on this device`
    : 'Storage unavailable. Progress lasts this visit.';
}
function showDialog(content) {
  document.querySelector('#dialog-content').innerHTML = content;
  if (!dialog.open) dialog.showModal();
}
function openLesson(day) {
  activeDay = day;
  const lesson = lessons[day - 1];
  if (!isUnlocked(day)) {
    showDialog(`<div class="dialog-art">${icon('lock')}</div><div class="eyebrow muted">GOOD THINGS ARE COMING</div><h2 id="dialog-title">A little surprise for December ${day}</h2><p>This door opens on December ${day}, ${calendarYear()}, at midnight in your local time. Past doors stay open, so you can learn at your own pace.</p><button class="primary-button" id="peek-button">Can’t wait? Explore all days ${icon('arrow')}</button>`);
    return;
  }
  showDialog(`<div class="lesson-meta">DECEMBER ${day} <span>·</span> ${lesson.category} <span>·</span> ${lesson.duration}</div><div class="dialog-art">${icon(lesson.icon)}</div><h2 id="dialog-title">${lesson.title}</h2>${preview && day > availableDays() ? '<p class="preview-label">A little peek ahead · Explore mode</p>' : ''}<p>${lesson.tip}</p><div class="challenge"><h3>${icon('spark')} Your mini challenge</h3><p>${lesson.challenge}</p></div><div class="prompt-heading"><h3>Give this prompt a try</h3><button class="copy-button" id="copy-prompt">Copy prompt ${icon('book')}</button></div><blockquote id="prompt-text"></blockquote><p class="lesson-note">Use Copilot in a supported editor or on GitHub. Access and features depend on your plan. Never share secrets; always review generated code.</p><button class="primary-button complete-button" id="complete-button">${completed.has(day) ? `${icon('check')} Completed — mark as unfinished` : `I did it! Mark complete ${icon('check')}`}</button>`);
  document.querySelector('#prompt-text').textContent = lesson.prompt;
}
function notify(text) {
  const toast = document.querySelector('#toast');
  toast.textContent = text;
  toast.classList.add('visible');
  clearTimeout(notify.timeout);
  notify.timeout = setTimeout(() => toast.classList.remove('visible'), 3500);
}
function setFilter(value) {
  filter = value;
  for (const [id, active] of [['all-filter', value === 'all'], ['completed-filter', value === 'completed']]) {
    document.getElementById(id).classList.toggle('active', active);
    document.getElementById(id).setAttribute('aria-pressed', active);
  }
  render();
}
document.querySelector('#all-filter').addEventListener('click', () => setFilter('all'));
document.querySelector('#completed-filter').addEventListener('click', () => setFilter('completed'));
document.querySelector('#preview-toggle').addEventListener('change', event => { preview = event.target.checked; render(); });
grid.addEventListener('click', event => {
  const card = event.target.closest('[data-day]');
  if (card) openLesson(Number(card.dataset.day));
  if (event.target.closest('#browse-days')) setFilter('all');
});
document.querySelector('#today-button').addEventListener('click', () => {
  setFilter('all');
  const card = grid.querySelector(`[data-day="${availableDays()}"]`);
  card?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
  card?.focus({ preventScroll: true });
});
document.querySelector('#how-button').addEventListener('click', () => {
  activeDay = null;
  showDialog(`<div class="dialog-art">${icon('gift')}</div><div class="eyebrow muted">A SMALL DAILY TRADITION</div><h2 id="dialog-title">31 doors. So many possibilities.</h2><ol class="how-list"><li><strong>Unwrap a day.</strong> A new lesson opens at midnight each day in December, using your device’s local date.</li><li><strong>Try a little something.</strong> Read a tip, open Copilot, and give the mini challenge a go. Beginners are very welcome.</li><li><strong>Celebrate your progress.</strong> Mark each lesson complete. Your wins are saved in this browser, with no account required.</li></ol><p>Outside December, the next calendar starts on December 1. Feeling curious? Switch on “Explore all days” to learn any time of year. Missed days always stay available during December.</p><p>Exploring this calendar is free. Copilot requires a GitHub account and an eligible plan; a free plan is available with usage limits.</p><a class="primary-button" href="https://docs.github.com/en/copilot/how-tos/set-up/install-copilot-extension" target="_blank" rel="noopener noreferrer">Set up GitHub Copilot ↗</a>`);
});
dialog.querySelector('.close-button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', async event => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
  if (event.target.closest('#peek-button')) {
    preview = true;
    document.querySelector('#preview-toggle').checked = true;
    render();
    openLesson(activeDay);
  }
  if (event.target.closest('#copy-prompt')) {
    try { await navigator.clipboard.writeText(lessons[activeDay - 1].prompt); notify('Prompt copied. Make it your own!'); }
    catch { notify('Couldn’t copy automatically. Select the prompt and copy it manually.'); }
  }
  if (event.target.closest('#complete-button') && activeDay) {
    const wasCompleted = completed.has(activeDay);
    wasCompleted ? completed.delete(activeDay) : completed.add(activeDay);
    try { localStorage.setItem(storageKey, JSON.stringify([...completed])); storageAvailable = true; }
    catch { storageAvailable = false; }
    dialog.close();
    render();
    // Rendering replaces the triggering card, so restore keyboard focus explicitly.
    (grid.querySelector(`[data-day="${activeDay}"]`) || document.querySelector('#completed-filter')).focus();
    notify(wasCompleted ? 'Lesson marked as unfinished. Come back any time.' : completed.size === 31 ? '31 little wins! Happy New Year, curious mind. ✨' : 'One more little win. Look at you go! ✨');
  }
});
function updateClock() {
  const now = today();
  const remaining = new Date(now.getFullYear() + 1, 0, 1) - now;
  document.querySelector('#count-days').textContent = String(Math.floor(remaining / 86400000)).padStart(2, '0');
  document.querySelector('#count-hours').textContent = String(Math.floor(remaining / 3600000) % 24).padStart(2, '0');
  document.querySelector('#count-minutes').textContent = String(Math.floor(remaining / 60000) % 60).padStart(2, '0');
  if (calendarDate !== now.toDateString()) { calendarDate = now.toDateString(); render(); }
}
render();
updateClock();
setInterval(updateClock, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateClock(); });
