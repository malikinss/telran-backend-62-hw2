// ./src/fibonacci.js
import { validateQuantity } from "./validation.js";

/**
 * @typedef {Object} FibonacciState
 * @property {number} index - Current index in the sequence
 * @property {number} prev - Previous Fibonacci number
 * @property {number} current - Current Fibonacci number
 */

/**
 * Creates initial state for Fibonacci sequence
 * @returns {FibonacciState}
 */
function createState() {
	return {
		index: 0,
		prev: 1,
		current: 1,
	};
}

/**
 * Calculates next Fibonacci number and updates state
 * @param {FibonacciState} state
 * @returns {number} next Fibonacci number
 */
function calculateNext(state) {
	const nextValue = state.prev + state.current;
	state.prev = state.current;
	state.current = nextValue;
	return nextValue;
}

/**
 * Returns the next value in the sequence or done flag
 * @param {FibonacciState} state
 * @param {number} quantity
 */
function getNextValue(state, quantity) {
	if (state.index >= quantity) {
		return { done: true };
	}

	const value = state.index < 2 ? 1 : calculateNext(state);

	state.index++;
	return { value, done: false };
}

/**
 * Creates an iterable Fibonacci sequence
 * @param {number} quantity
 * @returns {{ [Symbol.iterator]: () => Iterator<number> }}
 */
export function Fibonacci(quantity) {
	validateQuantity(quantity);

	return {
		[Symbol.iterator]() {
			const state = createState();
			return {
				next() {
					return getNextValue(state, quantity);
				},
			};
		},
	};
}
