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

const getMessage = function (desc, isPassed, interpreted, expected) {
    const failureMsg = `\nActual: [${interpreted}]\nExpected: [${expected}]`;
    const message = isPassed ? `${desc}` : `${desc}${failureMsg}`;

    return `${getSymbol(isPassed)} | ${message}`;
};

const test = function (desc, input, expected) {
    const interpreted = interpret(input);
    const isPassed = isEqual(interpreted, expected);
    const message = getMessage(desc, isPassed, interpreted, expected);

    console.log(message);
};

const testHalt = function () {
    test("Empty string with spaces", "   ", []);
    test("Only halt instruction with spaces", "  9  ", [9]);
    test("Halt at starting with spaces", "   9 1 2     3 777 4  ", [9, 1, 2, 3, 777, 4]);
    test("Halt in middle with spaces", " 1 2 3 4   9  1 2 3 4 ", [1, 2, 3, 4, 9, 1, 2, 3, 4]);
    test("Halt in ending with spaces", "1 2 3 4 9", [1, 2, 3, 4, 9]);
};

const testHaltWithSpaces = function () {
    test("Empty string", "", []);
    test("Only halt instruction", "9", [9]);
    test("Halt instruction at starting", "9 1 2 3 4", [9, 1, 2, 3, 4]);
    test("Halt instruction at middle", " 1 2 3 4 9 1 2 3 4 ", [1, 2, 3, 4, 9, 1, 2, 3, 4]);
    test("Halt instruction at ending", "1 2 3 4 9", [1, 2, 3, 4, 9]);
};

testHalt();
testHaltWithSpaces();