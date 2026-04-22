---
title: Explain the JavaScript event loop
category: JavaScript
type: technical
difficulty: medium
tags: [async, runtime, fundamentals]
---

JavaScript is single-threaded — only one piece of code runs at a time. The **event loop** is what lets it do async work without blocking: it coordinates the call stack, the task queue, and the microtask queue.

## The pieces

- **Call stack**: where synchronous code runs. One function at a time.
- **Web APIs / host APIs**: browser/Node hand off things like `setTimeout`, `fetch`, file I/O. They run *outside* the engine and post results back.
- **Microtask queue**: promise `.then` callbacks, `queueMicrotask`, `MutationObserver`.
- **Task (macrotask) queue**: `setTimeout`, `setInterval`, I/O events, UI events.

## The loop itself

1. Pop the next frame off the call stack until it's empty.
2. Drain the entire microtask queue.
3. Take **one** task from the task queue, run it. Back to step 2.
4. Render if needed (browsers).

Microtasks always drain fully before the next macrotask runs — that's why `Promise.resolve().then(...)` fires before a `setTimeout(..., 0)` scheduled at the same time.
