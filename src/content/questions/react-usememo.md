---
title: What does React.useMemo do and when should you use it?
category: React
type: technical
difficulty: medium
tags: [hooks, performance, rendering]
---

`useMemo` caches the result of a computation between renders so the work is only redone when its dependencies change.

```jsx
const filtered = useMemo(
  () => items.filter(item => item.active),
  [items]
);
```

Without `useMemo`, `filtered` would be recomputed on every render. With it, React returns the same reference as long as `items` hasn't changed.

## When it actually helps

1. **Expensive computations** — sorting, filtering, or transforming large arrays.
2. **Referential equality** — when a memoised child depends on the reference staying stable (e.g. passing an object or array to a `React.memo`-wrapped component or to another hook's dep array).

## When it's a waste

Cheap computations (arithmetic, short string joins) are usually faster to just rerun than to hash, compare, and look up. `useMemo` isn't free — it has its own overhead and adds complexity.

## Rule of thumb

Profile first. Reach for `useMemo` when you've measured a specific render cost, or when a downstream `React.memo`/`useEffect` needs a stable reference. Don't sprinkle it everywhere "just in case".
