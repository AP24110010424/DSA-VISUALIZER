/**
 * ══════════════════════════════════════════════════════
 *  DSA Visualizer — script.js
 *  Bubble Sort step-by-step animation
 *  Plain JavaScript — no frameworks needed!
 * ══════════════════════════════════════════════════════
 */

// ── DOM references ────────────────────────────────────
const arrayInput   = document.getElementById('arrayInput');
const speedRange   = document.getElementById('speedRange');
const btnRandom    = document.getElementById('btnRandom');
const btnGenerate  = document.getElementById('btnGenerate');
const btnSort      = document.getElementById('btnSort');
const btnReset     = document.getElementById('btnReset');
const btnPause     = document.getElementById('btnPause'); // NEW
const barsWrapper  = document.getElementById('barsWrapper');
const statusText   = document.getElementById('statusText');
const stepCounter  = document.getElementById('stepCounter');

// ── App state ─────────────────────────────────────────
let array       = [];
let isSorting   = false;
let isPaused    = false; // NEW
let comparisons = 0;
let swaps       = 0;

// ── Constants ─────────────────────────────────────────
const MAX_BARS      = 30;
const MAX_VALUE     = 100;
const STAGE_HEIGHT  = 210;
const SPEED_MAP = { 1: 800, 2: 450, 3: 220, 4: 90, 5: 25 };

// ══════════════════════════════════════════════════════
// SECTION 1 — Array helpers
// ══════════════════════════════════════════════════════
function generateRandomArray(count = 16) {
  return Array.from({ length: count }, () =>
    Math.floor(Math.random() * MAX_VALUE) + 1
  );
}

function parseInput() {
  const raw = arrayInput.value.trim();
  if (!raw) { setStatus('⚠ Please enter some numbers.', 'warn'); return null; }

  const nums = raw.split(',').map(s => s.trim()).filter(s => s !== '');
  const parsed = nums.map(Number);

  if (parsed.some(isNaN)) {
    setStatus('⚠ Only numbers separated by commas are allowed.', 'warn');
    return null;
  }
  if (parsed.length < 2) {
    setStatus('⚠ Enter at least 2 numbers to sort.', 'warn');
    return null;
  }
  if (parsed.length > MAX_BARS) {
    setStatus(`⚠ Max ${MAX_BARS} numbers allowed.`, 'warn');
    return null;
  }
  return parsed;
}

// ══════════════════════════════════════════════════════
// SECTION 2 — Rendering
// ══════════════════════════════════════════════════════
function renderBars(arr, i = -1, j = -1, sorted = new Set(), swap = false) {
  barsWrapper.innerHTML = '';
  const maxVal = Math.max(...arr, 1);

  arr.forEach((value, idx) => {
    const heightPx = Math.round((value / maxVal) * STAGE_HEIGHT);

    let stateClass = '';
    if (sorted.has(idx)) stateClass = 'sorted';
    else if (swap && (idx === i || idx === j)) stateClass = 'swapping';
    else if (!swap && (idx === i || idx === j)) stateClass = 'comparing';

    const bar = document.createElement('div');
    bar.className = `bar ${stateClass}`;
    bar.style.height = `${heightPx}px`;

    if (arr.length <= 22) {
      const label = document.createElement('span');
      label.className = 'bar-label';
      label.textContent = value;
      bar.appendChild(label);
    }

    barsWrapper.appendChild(bar);
  });
}

// ══════════════════════════════════════════════════════
// SECTION 3 — Status
// ══════════════════════════════════════════════════════
function setStatus(msg, type = 'info') {
  statusText.textContent = msg;
  statusText.style.color =
    type === 'warn'    ? '#f0a500' :
    type === 'success' ? '#7ee8a2' :
    type === 'error'   ? '#e84545' :
    '#e8eaf0';
}

function updateCounters() {
  stepCounter.textContent =
    `COMPARISONS: ${comparisons}   |   SWAPS: ${swaps}`;
}

// ══════════════════════════════════════════════════════
// SECTION 4 — Sleep (UPDATED)
// ══════════════════════════════════════════════════════
async function sleep(ms) {
  while (isPaused) {
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ══════════════════════════════════════════════════════
// SECTION 5 — Bubble Sort
// ══════════════════════════════════════════════════════
async function bubbleSort() {
  const arr     = [...array];
  const n       = arr.length;
  const sorted  = new Set();
  isSorting     = true;
  isPaused      = false;
  comparisons   = 0;
  swaps         = 0;

  btnSort.disabled     = true;
  btnRandom.disabled   = true;
  btnGenerate.disabled = true;
  btnReset.disabled    = false;
  btnPause.disabled    = false; // NEW
  btnPause.textContent = '⏸ Pause';

  updateCounters();
  setStatus('▶ Sorting in progress…');

  for (let pass = 0; pass < n - 1; pass++) {
    let swappedThisPass = false;

    for (let i = 0; i < n - 1 - pass; i++) {
      const delay = SPEED_MAP[speedRange.value] ?? 220;

      comparisons++;
      updateCounters();
      renderBars(arr, i, i + 1, sorted, false);
      await sleep(delay);

      if (arr[i] > arr[i + 1]) {
        swaps++;
        updateCounters();

        renderBars(arr, i, i + 1, sorted, true);
        await sleep(delay * 0.8);

        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swappedThisPass = true;
      }
    }

    sorted.add(n - 1 - pass);
    renderBars(arr, -1, -1, sorted);

    if (!swappedThisPass) {
      for (let k = 0; k < n - 1 - pass; k++) sorted.add(k);
      break;
    }
  }

  for (let k = 0; k < n; k++) sorted.add(k);
  renderBars(arr, -1, -1, sorted);

  array     = arr;
  isSorting = false;

  setStatus(`✔ Sorted! ${comparisons} comparisons, ${swaps} swaps.`, 'success');
  updateCounters();

  btnSort.disabled     = true;
  btnRandom.disabled   = false;
  btnGenerate.disabled = false;
  btnPause.disabled    = true; // NEW
}

// ══════════════════════════════════════════════════════
// SECTION 6 — Buttons
// ══════════════════════════════════════════════════════
btnPause.addEventListener('click', () => {
  if (!isSorting) return;
  isPaused = !isPaused;
  btnPause.textContent = isPaused ? '▶ Resume' : '⏸ Pause';
});

btnRandom.addEventListener('click', () => {
  if (isSorting) return;
  array = generateRandomArray(18);
  arrayInput.value = array.join(', ');
  renderBars(array);
  btnSort.disabled  = false;
  btnReset.disabled = false;
  comparisons = swaps = 0;
  updateCounters();
});

btnGenerate.addEventListener('click', () => {
  if (isSorting) return;
  const parsed = parseInput();
  if (!parsed) return;
  array = parsed;
  renderBars(array);
  btnSort.disabled  = false;
  btnReset.disabled = false;
  comparisons = swaps = 0;
  updateCounters();
});

btnSort.addEventListener('click', () => {
  if (isSorting || array.length === 0) return;
  bubbleSort();
});

btnReset.addEventListener('click', () => {
  isSorting = false;
  isPaused  = false;

  const parsed = parseInput();
  if (!parsed) {
    barsWrapper.innerHTML = '';
    btnSort.disabled  = true;
    btnReset.disabled = true;
    comparisons = swaps = 0;
    updateCounters();
    return;
  }

  array = parsed;
  renderBars(array);
  btnSort.disabled     = false;
  btnRandom.disabled   = false;
  btnGenerate.disabled = false;
  btnPause.disabled    = true;
  comparisons = swaps  = 0;
  updateCounters();
});

arrayInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !isSorting) btnGenerate.click();
});

updateCounters();