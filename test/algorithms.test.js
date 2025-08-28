const { sortManual, maxSubarraySum, sumEvenNumbers } = require('../src/algorithms');

describe('Algorithms Unit Tests', () => {

    // Test 1: Sorting Manual
    describe('sortManual', () => {
        test('should sort array in descending order', () => {
            const input = [1, 2, 4, 3, 5, 3, 2, 1];
            const expected = [5, 4, 3, 3, 2, 2, 1, 1];
            expect(sortManual(input)).toEqual(expected);
        });

        test('should handle empty array', () => {
            expect(sortManual([])).toEqual([]);
        });

        test('should handle single element array', () => {
            expect(sortManual([5])).toEqual([5]);
        });

        test('should handle negative numbers', () => {
            const input = [-3, -1, -2, -4];
            const expected = [-1, -2, -3, -4];
            expect(sortManual(input)).toEqual(expected);
        });

        test('should not mutate original array', () => {
            const input = [3, 1, 2];
            const original = [...input];
            sortManual(input);
            expect(input).toEqual(original);
        });
    });

    // Test 2: Maximum Subarray Sum
    describe('maxSubarraySum', () => {
        test('should return correct sum for [100, 200, 300, 400], 2', () => {
            expect(maxSubarraySum([100, 200, 300, 400], 2)).toBe(700);
        });

        test('should return correct sum for [1, 4, 2, 10, 23, 3, 1, 0, 20], 4', () => {
            expect(maxSubarraySum([1, 4, 2, 10, 23, 3, 1, 0, 20], 4)).toBe(39);
        });

        test('should return correct sum for [-3, 4, 0, -2, 6, -1], 2', () => {
            expect(maxSubarraySum([-3, 4, 0, -2, 6, -1], 2)).toBe(5);
        });

        test('should return null when window size larger than array', () => {
            expect(maxSubarraySum([1, 2, 3], 5)).toBeNull();
        });

        test('should return 0 for window size 0', () => {
            expect(maxSubarraySum([1, 2, 3], 0)).toBe(0);
        });

        test('should handle negative numbers only', () => {
            expect(maxSubarraySum([-1, -2, -3, -4], 2)).toBe(-3);
        });
    });

    // Test 3: Sum Even Numbers in Nested Object
    describe('sumEvenNumbers', () => {
        test('should sum even numbers from nested object 1', () => {
            const input = {
                outer: 2,
                obj: {
                    inner: 2,
                    otherObj: {
                        superInner: 2,
                        notANumber: true,
                        alsoNotANumber: "yup"
                    }
                }
            };
            expect(sumEvenNumbers(input)).toBe(6);
        });

        test('should sum even numbers from nested object 2', () => {
            const input = {
                a: 2,
                b: {b: 2, bb: {b: 3, bb: {b: 2}}},
                c: {c: {c: 2}, cc: 'ball', ccc: 5},
                d: 1,
                e: {e: {e: 4}, ee: 'car'}
            };
            expect(sumEvenNumbers(input)).toBe(12);
        });

        test('should return 0 for object with no even numbers', () => {
            const input = {
                a: 1,
                b: {c: 3, d: {e: 5}},
                f: "string",
                g: true
            };
            expect(sumEvenNumbers(input)).toBe(0);
        });

        test('should handle empty object', () => {
            expect(sumEvenNumbers({})).toBe(0);
        });

        test('should ignore non-number values', () => {
            const input = {
                a: 2,
                b: "4",
                c: {d: 6, e: null}
            };
            expect(sumEvenNumbers(input)).toBe(8);
        });

        test('should handle odd numbers correctly', () => {
            const input = {
                a: 1,
                b: 3,
                c: {d: 5, e: 2}
            };
            expect(sumEvenNumbers(input)).toBe(2);
        });
    });
});