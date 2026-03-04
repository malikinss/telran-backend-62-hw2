// ./src/validation.js

/**
 * Checks if value is a number
 * @param {*} value
 * @returns {boolean}
 */
function isNumber(value) {
	return typeof value === "number" && !Number.isNaN(value);
}

/**
 * Checks if value is an integer
 * @param {*} value
 * @returns {boolean}
 */
function isInteger(value) {
	return isNumber(value) && Number.isInteger(value);
}

/**
 * Checks if value is a positive number
 * @param {number} value
 * @returns {boolean}
 */
function isPositive(value) {
	return isInteger(value) && value > 0;
}

/**
 * Validates that quantity is a positive integer
 * @param {*} quantity
 * @throws {TypeError} if validation fails
 */
export function validateQuantity(quantity) {
	if (!isPositive(quantity)) {
		throw new TypeError("Quantity must be a positive integer");
	}
}
