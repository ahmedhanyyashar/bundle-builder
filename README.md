# Bundle Builder

A multi-step security system bundle builder with a live review panel. Built as a React prototype matching the provided [Figma design](https://www.figma.com/design/JYf61etQVqeseX7oY5alGz/Frontend-Test-Figma?node-id=68-9795&t=bMRwi0WMoYKK2Ggy-0).

## Demo Screenshot

![Bundle Builder Demo](/public/screenshot.jpeg)

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:5173. Requires Node 18+.

```bash
npm run build   # production build
npm run preview # preview production build locally
```

---

## Architecture decisions

### Feature-based folder structure

Everything lives under `src/features/bundle-builder/`. The rest of the app (`App.tsx`) imports exactly one thing: `BundleBuilder`. 

### Prices stored as integers (cents)

`2798` not `27.98`. Float arithmetic on financial data causes rounding bugs that only show up at scale. The `formatPrice(cents)` util handles display.

### variantId as the single key for all quantity state

`quantities` is `Record<variantId, number>`. This makes the variant-switching behavior correct by design:


### persist middleware with partialize

Zustand's `persist` middleware writes to localStorage on every change. `partialize` strips `openStep` — UI state shouldn't survive a reload, selection state should. "Save my system for later" shows a confirmation; the storage was already happening.

### Mobile: bottom drawer, not stacked panel

A stacked review panel is always 4 accordion steps away on mobile. A sticky floating bar + slide-up drawer keeps the total and CTA always accessible.

---

## What I didn't finish / tradeoffs

- **No pixel-perfect design matching** — incorporated AI assistance and prioritized principle alignment over exact visual fidelity.
- **No real product images** — used placeholder images from https://placehold.co with different sizes.
- **No icon/component library** — built basic components and icons with AI; for production env we would use accessible, ready made primitives.
- **No backend** — local JSON file per spec.
- **Data model is pragmatic, no normalization/transformation** — product objects were extended with workflow-specific identifiers (e.g., stepId), though in a proper backend design such metadata would be decoupled from core product entities or is even derviable from category.
- **Image assets not optimized** — images served directly from public without compression or responsive sizing.
- **Checkout is an alert()** — per spec: "a placeholder is fine."
- **No tests** — given my work time constraints I prioritised architectural correctness. `formatPrice`, `groupByCategory`, and Zustand selectors are the highest-value test targets.
