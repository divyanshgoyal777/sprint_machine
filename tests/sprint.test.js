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

const testEmptyString = function () {
    test("Empty string with spaces", "   ", []);
    test("Empty string", "", []);
};

const HaltWithSpaces = function () {
    test("Halt instruction with spaces", "  9  ", [9]);
    test("Halt in starting with spaces", "   9 1 2 3 777 4", [9, 1, 2, 3, 777, 4]);
    test("Halt in middle with spaces", " 1 2 3 4   9  1 2 3 4", [1, 2, 3, 5, 9, 1, 2, 3, 4]);
    test("Halt in ending with spaces", "1 2 3 4    9   ", [1, 2, 3, 5, 9]);
};

const HaltWithoutSpaces = function () {
    test("Halt instruction without space", "9", [9]);
    test("Halt instruction at starting", "9 1 2 3 4", [9, 1, 2, 3, 4]);
    test("Halt instruction at middle", "1 2 3 4 9 1 2 3 4", [1, 2, 3, 5, 9, 1, 2, 3, 4]);
    test("Halt instruction at ending", "1 2 3 5 9", [1, 2, 3, 5, 9]);
};

const AddWithSpaces = function () {
    test("Add instruction with spaces", "   1 2 3 4  ", [1, 2, 3, 5]);
    test("Add in starting with spaces", "   1    22 333 4", [1, 22, 333, 355]);
    test("Add in middle with spaces", " 1 2 3 4     1      2 3 4", [1, 2, 3, 5, 1, 2, 3, 5]);
    test("Add in ending with spaces", "1 2 3 4        1 2 3 4  ", [1, 2, 3, 5, 1, 2, 3, 5]);
};

const AddWithoutSpaces = function () {
    test("Add instruction without spaces", "1 1 1 1 1 1 1 1 1", [1, 1, 1, 2, 1, 1, 1, 2, 1]);
    test("Add at starting", "1 22 333 4", [1, 22, 333, 355]);
    test("Add in middle", " 1 2 3 4 1 2 3 4 1 2 3 4", [1, 2, 3, 5, 1, 2, 3, 5, 1, 2, 3, 5]);
    test("Add in ending", "1 2 3 4 1 2 3 4", [1, 2, 3, 5, 1, 2, 3, 5]);
};

const testWithSpaces = function () {
    HaltWithSpaces();
    AddWithSpaces();
};

const testWithoutSpaces = function () {
    HaltWithoutSpaces();
    AddWithoutSpaces();
};

testEmptyString();
testWithSpaces();
testWithoutSpaces();