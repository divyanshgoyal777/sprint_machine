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
    const message = isPassed ? desc : `${desc}${failureMsg}`;

    return `${getSymbol(isPassed)} | ${message}`;
};

const test = function (desc, input, expected) {
    const interpreted = interpret(input);
    const isPassed = isEqual(interpreted, expected);
    const message = getMessage(desc, isPassed, interpreted, expected);

    console.log(message);
};

const testEmptyString = function () {
    test("Empty string", "", []);
    test("Empty string with spaces", "   ", []);
};

const haltWithSpaces = function () {
    test("Halt instruction with spaces", "  9  ", [9]);
    test("Halt instruction at starting", "   9 1 2 3 777 4", [9, 1, 2, 3, 777, 4]);
    test("Halt instruction in middle", " 1 10 3 4    1 2 3 4", [1, 10, 3, 4, 1, 2, 3, 4]);
    test("Halt instruction at ending", "1 2 3 4    9   ", [1, 2, 3, 5, 9]);
};

const haltWithoutSpaces = function () {
    test("Halt instruction", "9", [9]);
    test("Halt instruction at starting", "9 1 2 3 777 4", [9, 1, 2, 3, 777, 4]);
    test("Halt instruction in middle", "1 2 3 4 9 1 2 3 4", [1, 2, 3, 5, 9, 1, 2, 3, 4]);
    test("Halt instruction at ending", "1 2 3 4 9", [1, 2, 3, 5, 9]);
};

const addWithSpaces = function () {
    test("Incomplete add instruction", "  1  ", [1]);
    test("Incomplete add instruction with two parameters", "  1   2   3  ", [1, 2, 3]);
    test("Add instruction with spaces", "   1 2 3 4  ", [1, 2, 3, 5]);
    test("Add instruction with multiple spaces", "   1    2 3 4 9", [1, 2, 3, 5, 9]);
    test("Add multiple instructions", "1 2  3 4    1     4 4 8  9", [1, 2, 3, 5, 1, 4, 4, 10, 9]);
    test("Add instruction at ending", "1 2 3 4    1  4  4    2   ", [1, 10, 3, 5, 1, 4, 4, 2]);
    test("Incomplete add instruction after valid add", "1   2 3   4 1  ", [1, 2, 3, 5, 1]);
};

const addWithoutSpaces = function () {
    test("Incomplete add instruction", "1", [1]);
    test("Incomplete add instruction with two parameters", "1 2 3", [1, 2, 3]);
    test("Add instruction", "1 2 3 4", [1, 2, 3, 5]);
    test("Add instruction at starting", "1 2 3 4 9", [1, 2, 3, 5, 9]);
    test("Add multiple instructions", "1 2 3 4 1 4 4 8 9", [1, 2, 3, 5, 1, 4, 4, 10, 9]);
    test("Add instruction at ending", "1 2 3 4 1 4 4 2", [1, 10, 3, 5, 1, 4, 4, 2]);
    test("Incomplete add instruction after valid add", "1   2 3   4 1  ", [1, 2, 3, 5, 1]);
    test("Out of bounds", "1 6 4 4 1 10 4 15 1 2 3 4", [1, 6, 4, 14, 1, 10, 4, 15, 1, 2, 3, 4]);
    test("Wrong instruction", "2 3 1 1 2 6 9", [2, 3, 1, 1, 2, 6, 9]);
};

const testWithSpaces = function () {
    console.log("\n--------Halt with spaces--------\n");
    haltWithSpaces();
    console.log("\n--------Add with spaces--------\n");
    addWithSpaces();
};

const testWithoutSpaces = function () {
    console.log("\n--------Halt without spaces--------\n");
    haltWithoutSpaces();
    console.log("\n--------Add without spaces--------\n");
    addWithoutSpaces();
};

testEmptyString();
testWithSpaces();
testWithoutSpaces();