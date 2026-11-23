const { interpret } = require('../lib/sprint');

const isEqual = function (input, expected) {
    if (input.length !== expected.length) return false;

    for (let i = 0; i < input.length; i++) {
        if (input[i] !== expected[i]) return false;
    }

    return true;
};

const getSymbol = function (isPassed) {
    return isPassed ? "✅" : "❌";
};

const getMessage = function (isPassed, input, interpreted, expected) {
    const failureMsg = `\nActual: [${interpreted}]\nExpected: [${expected}]`;
    const message = isPassed ? `${input}` : `${input}${failureMsg}`;

    return `${getSymbol(isPassed)} | ${message}`;
};

const test = function (input, expected) {
    const interpreted = interpret(input);
    const isPassed = isEqual(interpreted, expected);
    const message = getMessage(isPassed, input, interpreted, expected);

    console.log(message);
};

test("", []);
test("9", [9]);
test("9 1 2     3 4", [9, 1, 2, 3, 4]);
test(" 1 2 3 4   9  1 2 3 4 ", [1, 2, 3, 4, 9, 1, 2, 3, 4]);
test("1 2 3 4 9", [1, 2, 3, 4, 9]);