const { INSTRUCTION_ARGUMENTS } = require("./constants");
const { isInsideBound, getAddresses } = require("./memory");

const executeArithmeticOperation = function (numbers, i, totalArguments, operator) {
    if (i + totalArguments >= numbers.length) {
        return false;
    };

    const offsets = [1, 2, 3];
    const [firstAddress, secondAddress, resultAddress] = getAddresses(numbers, i, offsets);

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

const executeJumpOperation = function (numbers, i, condition) {
    const offsets = [1, 2, 3];
    const [firstAddress, secondAddress, jumpAddress] = getAddresses(numbers, i, offsets);

    if (isInsideBound(numbers, firstAddress, secondAddress, jumpAddress)) {
        return eval(`${numbers[firstAddress]} ${condition} ${numbers[secondAddress]}`) ? jumpAddress : 0;
    }

    return 0;
};

const executeJumpIfEqual = function (numbers, i) {
    return executeJumpOperation(numbers, i, "===");
};

const executeJumpIfLessThan = function (numbers, i) {
    return executeJumpOperation(numbers, i, "<");
};

module.exports = {
    executeAddition,
    executeSubtraction,
    executeJumpIfEqual,
    executeJumpIfLessThan,
};