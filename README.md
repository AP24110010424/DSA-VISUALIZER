# DSA Visualizer — Bubble Sort

A beginner-friendly, browser-based visualizer for the **Bubble Sort** algorithm built with plain **HTML + CSS + JavaScript** — no libraries, no build tools, no dependencies.

---

## ✨ Features

| Feature | Detail |
|---|---|
| Custom array input | Type comma-separated numbers |
| Random array | One click generates 18 random values |
| Animated sorting | Watch each comparison and swap happen live |
| Color coding | Blue = idle · Amber = comparing · Red = swapping · Green = sorted |
| Speed control | 5-step slider from slow (800 ms) to fast (25 ms) |
| Comparison & swap counters | Live stats update during the sort |
| Early-exit optimisation | Stops when no swaps occurred in a pass |

---

## 🚀 How to Run

1. Download or clone this folder.
2. Open **`index.html`** in any modern browser.
3. Done! No server, no install, no build step.

---

## 📁 File Structure

```
DSA-Visualizer/
├── index.html   — page structure & elements
├── style.css    — all visual styling (dark industrial theme)
├── script.js    — array logic + Bubble Sort animation
└── README.md    — this file
```

---

## 🧠 How Bubble Sort Works

Bubble Sort repeatedly walks through the array comparing adjacent pairs. If a pair is out of order (left > right) it swaps them. After each full pass, the largest unsorted value "bubbles up" to its correct position at the end.

```
Pass 1:  [64, 34, 25, 12, 22]
  compare 64 vs 34 → swap  → [34, 64, 25, 12, 22]
  compare 64 vs 25 → swap  → [34, 25, 64, 12, 22]
  compare 64 vs 12 → swap  → [34, 25, 12, 64, 22]
  compare 64 vs 22 → swap  → [34, 25, 12, 22, 64] ✔ 64 is sorted

Pass 2:  [34, 25, 12, 22, ✔64]
  … and so on until fully sorted
```

| Property | Value |
|---|---|
| Time Complexity | O(n²) — worst & average |
| Space Complexity | O(1) — sorts in place |
| Stable sort? | Yes |

---

## 🎮 Usage Tips

- **Slow the speed down** while learning — watch exactly which bars are being compared.
- **Enter a reverse-sorted array** (e.g. `10, 9, 8, 7, 6, 5`) for the worst case.
- **Enter an already-sorted array** to see the early-exit optimisation kick in.
- Labels disappear when array length > 22 to avoid clutter.

---

## 💡 Learning Notes (for beginners)

The key JavaScript concepts used in this project:

- **`async/await` + `setTimeout`** — pause execution between steps to create animation
- **DOM manipulation** — `createElement`, `classList`, `style.height`
- **Array destructuring** — `[arr[i], arr[j]] = [arr[j], arr[i]]` for swapping
- **CSS custom properties (variables)** — theming all colors from one place
- **Event listeners** — wiring buttons to functions

---

*Made with ♥ by KRISHNA MOHAN PEMMANABOIDI as a beginner DSA learning project.*

