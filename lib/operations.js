const { INSTRUCTION_ARGUMENTS } = require("./constants");
const { isInsideBound, getAddress } = require("./memory");

const executeArithmeticOperation = function (numbers, i, totalArguments, operator) {
    if (i + totalArguments >= numbers.length) {
        return false;
    };

    const firstAddress = getAddress(numbers, i, 1);
    const secondAddress = getAddress(numbers, i, 2);
    const resultAddress = getAddress(numbers, i, 3);

    if (isInsideBound(numbers, firstAddress, secondAddress, resultAddress)) {
        numbers[resultAddress] = eval(`${numbers[firstAddress]} ${operator} ${numbers[secondAddress]}`);
        return true;
    }

    return false;
};

const executeAddition = function (numbers, i) {
    return executeArithmeticOperation(numbers, i, INSTRUCTION_ARGUMENTS.ADD, '+');
};

const executeSubtraction = function (numbers, i) {
    return executeArithmeticOperation(numbers, i, INSTRUCTION_ARGUMENTS.SUB, '-');
};

module.exports = {
    executeAddition,
    executeSubtraction,
};