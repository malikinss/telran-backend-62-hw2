# Homework 2 – Fibonacci Iterator

## Task Definition

The goal of Homework 2 is to implement a **Fibonacci number generator** as an **iterator** in JavaScript.

Specifically, the task requires:

1. Writing a module `fibonacci.js` with a function `Fibonacci(quantity)` that:
    - Returns an **iterable object** implementing the iterator protocol.
    - Generates Fibonacci numbers one by one, **without precomputing the entire sequence**.
    - Supports iteration using `for...of` or by calling `next()` manually.

2. Using the **iterator protocol** or a **generator function** to implement the sequence.

Fibonacci formula:

```
F₁ = 1
F₂ = 1
Fₙ = Fₙ₋₁ + Fₙ₋₂
```

Sequence example:

```
1, 1, 2, 3, 5, 8, 13, 21 ...
```

---

## 📝 Description

This project implements a **lazy Fibonacci sequence iterator in JavaScript**, allowing iteration over Fibonacci numbers **without creating large arrays in memory**.

Key components:

- **`Fibonacci(quantity)` function** – returns an iterable that produces Fibonacci numbers up to the requested quantity.
- **Validation module `validation.js`** – ensures the `quantity` parameter is a positive integer.
- **Iterator logic** – encapsulated via `createState`, `calculateNext`, and `getNextValue` helper functions.
- **Jest tests** – validate sequence correctness, input validation, iterator behavior, and large quantities.

Project structure:

```
./src/
 ├─ fibonacci.js          # Fibonacci iterator implementation
 ├─ validation.js         # Input validation helpers
 ./tests/
 └─ fibonacci.test.js     # Jest tests for Fibonacci iterator
```

---

## 🎯 Purpose

The homework focuses on:

1. **Iterator protocol** – implementing custom iterables in JavaScript.
2. **Lazy evaluation** – computing Fibonacci numbers only as needed.
3. **Input validation** – ensuring robust error handling for invalid arguments.
4. **Testing practices** – comprehensive Jest tests for correctness, iteration, and edge cases.

---

## 🔍 How It Works

1. **Initialization**
    - `Fibonacci(quantity)` validates input using `validateQuantity`.
    - `createState()` initializes the internal state (`index`, `prev`, `current`).

2. **Fetching Fibonacci numbers**
    - `getNextValue(state, quantity)` returns the next number in sequence and updates the internal state.
    - `calculateNext(state)` computes the next Fibonacci number using the formula: `next = prev + current`.

3. **Iteration**
    - The object returned by `Fibonacci(quantity)` implements `[Symbol.iterator]()`.
    - Can be iterated using `for...of` loops or manually via `iterator.next()`.

4. **Error Handling**
    - Throws `TypeError` for invalid inputs: non-integer, non-positive, or non-number values.

---

## 📜 Output Example

### ✅ Using `for...of`

```js
import { Fibonacci } from "./src/fibonacci.js";

for (const num of Fibonacci(8)) {
	console.log(num);
}
```

Output:

```
1
1
2
3
5
8
13
21
```

### ✅ Using `next()` manually

```js
const iter = Fibonacci(4)[Symbol.iterator]();
console.log(iter.next()); // { value: 1, done: false }
console.log(iter.next()); // { value: 1, done: false }
console.log(iter.next()); // { value: 2, done: false }
console.log(iter.next()); // { value: 3, done: false }
console.log(iter.next()); // { done: true }
```

### ❌ Invalid input

```js
Fibonacci(-5); // → TypeError: Quantity must be a positive integer
```

---

## 📦 Usage

```js
import { Fibonacci } from "./src/fibonacci.js";

const fibSequence = Fibonacci(10);
for (const num of fibSequence) {
	console.log(num);
}
```

### Running Tests

```bash
npm test
```

Tests cover:

- Validation for invalid inputs
- Correctness of the Fibonacci sequence
- Iterator `next()` functionality
- For-of loop iteration
- Stress testing for large sequences

---

## ✅ Dependencies

- Node.js 18+
- `jest` for testing

---

## 📊 Project Status

**Status:** ✅ Completed

- Fibonacci iterator implemented according to specifications.
- Input validation for positive integers.
- Lazy evaluation (no precomputed arrays).
- Comprehensive Jest tests covering edge cases, iterator usage, and large sequences.

---

## 📄 License

MIT License

---

## 🧮 Conclusion

This project demonstrates:

- Implementing **custom iterables and the iterator protocol** in JavaScript.
- Lazy evaluation of numeric sequences.
- Robust input validation.
- Comprehensive testing with **Jest**.

---

Made with ❤️ and `JavaScript` by **Sam-Shepsl Malikin** 🎓
