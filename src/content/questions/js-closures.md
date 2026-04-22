---
title: What is a closure in JavaScript?
category: JavaScript
type: technical
difficulty: easy
tags: [scope, functions, fundamentals]
---

A **closure** is a function bundled together with references to the variables in the scope where it was defined. Even after the outer function returns, the inner function retains access to those variables.

```js
function makeCounter() {
  let count = 0;
  return function increment() {
    count += 1;
    return count;
  };
}

const next = makeCounter();
next(); // 1
next(); // 2
```

`next` still has access to `count` even though `makeCounter` has already returned. This is the closure.

## Why it matters

- **Data privacy**: variables captured in a closure are not accessible from outside, which is the basis for the module pattern.
- **Callbacks and event handlers**: closures let handlers remember the context they were created in.
- **Currying and partial application**: closures hold the already-applied arguments.

## A common gotcha

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// logs 3, 3, 3
```

`var` has function scope, so every callback closes over the same `i`. Using `let` (block-scoped) creates a new binding per iteration, fixing the output to `0, 1, 2`.
