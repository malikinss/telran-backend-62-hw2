// ./tests/fibonacci.test.js
import { Fibonacci } from "../src/fibonacci.js";
import { describe, test, expect } from "@jest/globals";

describe("Fibonacci Iterator", () => {
	// --- Invalid inputs ---
	const invalidInputs = [
		"abc",
		null,
		undefined,
		{},
		[],
		() => {}, // non-number
		3.14,
		-2.5,
		0.001, // non-integer
		0,
		-1,
		-10, // zero or negative
	];

	test.each(invalidInputs)(
		"throws TypeError for invalid input: %p",
		(input) => {
			expect(() => Fibonacci(input)).toThrow(TypeError);
		},
	);

	// --- Sequence correctness ---
	test("returns correct first 8 Fibonacci numbers", () => {
		const expected = [1, 1, 2, 3, 5, 8, 13, 21];
		expect(Array.from(Fibonacci(8))).toEqual(expected);
	});

	test("returns correct length of sequence", () => {
		const quantity = 5;
		expect(Array.from(Fibonacci(quantity))).toHaveLength(quantity);
	});

	// --- Iterator `next()` method ---
	test("iterator.next() works correctly", () => {
		const expected = [1, 1, 2, 3];
		const iter = Fibonacci(expected.length)[Symbol.iterator]();

		expected.forEach((num) => {
			expect(iter.next()).toEqual({ value: num, done: false });
		});

		expect(iter.next()).toEqual({ done: true });
	});

	// --- For-of loop ---
	test("for...of loop iterates correctly", () => {
		const expected = [1, 1, 2, 3, 5, 8];
		const result = [];
		for (const num of Fibonacci(expected.length)) result.push(num);
		expect(result).toEqual(expected);
	});

	// --- Stress test for large quantity ---
	test("handles large sequences without errors", () => {
		const quantity = 50; // reasonable large number
		const result = Array.from(Fibonacci(quantity));
		expect(result).toHaveLength(quantity);
		expect(result[0]).toBe(1);
		expect(result[1]).toBe(1);
		expect(result[quantity - 1]).toBe(
			result[quantity - 2] + result[quantity - 3],
		);
	});
});
