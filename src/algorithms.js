const sortManual = (arr) => {
    const nums = [...arr];
    let swapped;

    do {
        swapped = false;
        for (let i = 0; i < nums.length - 1; i++) {
            if (nums[i] < nums[i + 1]) {
                [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
                swapped = true;
            }
        }
    } while (swapped);

    return nums;
};

const maxSubarraySum = (arr, num) => {
    if (num > arr.length) return null;
    if (num <= 0) return 0;

    let maxSum = 0;
    let tempSum = 0;

    for (let i = 0; i < num; i++) {
        maxSum += arr[i];
    }

    tempSum = maxSum;

    for (let i = num; i < arr.length; i++) {
        tempSum = tempSum - arr[i - num] + arr[i];
        maxSum = Math.max(maxSum, tempSum);
    }

    return maxSum;
};

const sumEvenNumbers = (obj) => {
    let sum = 0;

    const traverse = (currentObj) => {
        Object.values(currentObj).forEach(value => {
            if (typeof value === 'number' && value % 2 === 0) {
                sum += value;
            } else if (typeof value === 'object' && value !== null) {
                traverse(value);
            }
        });
    };

    traverse(obj);
    return sum;
};

module.exports = {
    sortManual,
    maxSubarraySum,
    sumEvenNumbers
};