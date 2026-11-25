const { INSTRUCTION_ARGUMENTS } = require("./constants");
const { isInsideBound, getAddresses } = require("./memory");

const executeArithmeticOperation = function (numbers, index, totalArguments, operator) {
    if (index + totalArguments >= numbers.length) {
        return false;
    };

    const offsets = [1, 2, 3];
    const [firstAddress, secondAddress, resultAddress] = getAddresses(numbers, index, offsets);

    if (isInsideBound(numbers, firstAddress, secondAddress, resultAddress)) {
        numbers[resultAddress] = eval(`${numbers[firstAddress]} ${operator} ${numbers[secondAddress]}`);
        return true;
    }

    return false;
};

const executeAddition = function (numbers, index) {
    return executeArithmeticOperation(numbers, index, INSTRUCTION_ARGUMENTS.ADD, '+');
};

const executeSubtraction = function (numbers, index) {
    return executeArithmeticOperation(numbers, index, INSTRUCTION_ARGUMENTS.SUB, '-');
};

const executeJumpOperation = function (numbers, index, condition) {
    const offsets = [1, 2, 3];
    const [firstAddress, secondAddress, jumpAddress] = getAddresses(numbers, index, offsets);

    if (isInsideBound(numbers, firstAddress, secondAddress, jumpAddress)) {
        return eval(`${numbers[firstAddress]} ${condition} ${numbers[secondAddress]}`) ? jumpAddress : 0;
    }

    return 0;
};

const executeJumpIfEqual = function (numbers, index) {
    return executeJumpOperation(numbers, index, "===");
};

const executeJumpIfLessThan = function (numbers, index) {
    return executeJumpOperation(numbers, index, "<");
};

module.exports = {
    executeAddition,
    executeSubtraction,
    executeJumpIfEqual,
    executeJumpIfLessThan,
};