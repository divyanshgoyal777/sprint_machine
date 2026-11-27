const { interpret } = require("../lib/program");
// const { interpret } = require('../lib/sprint');

const isEqual = function (input, expected) {
    if (input.length !== expected.length) {
        return false;
    };

    for (let i = 0; i < input.length; i++) {
        if (input[i] !== expected[i]) {
            return false;
        };
    }

    return true;
};

const getSymbol = function (isPassed) {
    return isPassed ? "✅" : "❌";
};

const getMessage = function (desc, isPassed, interpreted, expected) {
    const failureMsg = `\nActual: [${interpreted.memory}]\nExpected: [${expected}]`;
    const message = isPassed ? desc : `${desc}${failureMsg}`;

    return `${getSymbol(isPassed)} | ${message}`;
};

const test = function (desc, input, expected) {
    const interpreted = interpret(input);
    const isPassed = isEqual(interpreted.memory, [0, ...expected]);
    const message = getMessage(desc, isPassed, interpreted, expected);

    console.log(message);
};

const testEmptyString = function () {
    test("Empty string", "", []);
    test("Empty string with spaces", "   ", []);
};

const halt = function () {
    test("Halt instruction", "9", [9]);
    test("Halt instruction at starting", "9 1 2 3 777 4", [9, 1, 2, 3, 777, 4]);
    test("Halt instruction in middle", "1 2 3 4 9 1 2 3 4", [1, 2, 3, 5, 9, 1, 2, 3, 4]);
    test("Halt instruction at ending", "1 2 3 4 9", [1, 2, 3, 5, 9]);
};

const add = function () {
    test("Incomplete add instruction", "1", [1]);
    test("Incomplete add instruction with two parameters", "1 2 3", [1, 2, 3]);
    test("Add instruction", "1 2 3 4", [1, 2, 3, 5]);
    test("Add instruction at starting", "1 2 3 4 9", [1, 2, 3, 5, 9]);
    test("Add multiple instructions", "1 2 3 4 1 4 4 8 9", [1, 2, 3, 5, 1, 4, 4, 10, 9]);
    test("Add instruction at ending", "1 2 3 4 1 4 4 2", [1, 10, 3, 5, 1, 4, 4, 2]);
    test("Incomplete add instruction after valid add", "1   2 3   4 1  ", [1, 2, 3, 5, 1]);
    test("Out of bounds", "1 6 4 4 1 10 4 15 1 2 3 4", [1, 6, 4, 14, 1, 10, 4, 15, 1, 2, 3, 4]);
    test("Wrong instruction", "2 3 1 1 2 6 9", [-1, 3, 1, 1, 2, 6, 9]);
};

const subtract = function () {
    test("Incomplete sub instruction", "2", [2]);
    test("Incomplete sub instruction with two parameters", "2 2 3", [2, 2, 3]);
    test("Sub instruction", "2 2 3 4", [2, 2, 3, -1]);
    test("Sub instruction at starting", "2 3 2 4", [2, 3, 2, -1]);
    test("Sub multiple instructions", "2 2 3 4 2 4 4 8 9", [2, 2, 3, -1, 2, 4, 4, 0, 9]);
    test("Incomplete sub instruction after valid sub", "2 2 3 4 2", [2, 2, 3, -1, 2]);
    test("Out of bounds", "2 6 4 4 2 10 4 15 2 2 3 4", [2, 6, 4, 6, 2, 10, 4, 15, 2, 2, 3, 4]);
    test("Wrong instruction", "8 3 2 2 2 6 9", [8, 3, 2, 2, 2, 6, 9]);
};

const jump = function () {
    test("Incomplete jump instruction", "3", [3]);
    test("Jump instruction", "3 2 3 6", [3, 2, 3, 6]);
    test("Jump instruction at starting", "3 7 1 2 2 2 9", [3, 7, 1, 2, 2, 2, 9]);;
    test("Jump multiple instructions", "3 3 3 5 2 4 3 8 9", [3, 3, 3, 5, 2, 4, 3, 2, 9]);
    test("Incomplete jump instruction after valid jump", "3 3 3", [3, 3, 3]);
    test("Out of bounds", "3 10", [3, 10]);
    test("Wrong instruction", "10 3 2 2 2 6 9", [10, 3, 2, 2, 2, 6, 9]);
    test("Infinity jump", "3 1", [3, 1]);
    test("Infinity jump with other instruction", "3 3 1 2 3 6 3 1", [3, 3, 1, 4, 3, 4, 3, 1]);
    test("Max addition using jump", "1 7 6 7 3 1 0", [1, 7, 6, 7, 3, 1, 501]);
};

const jumpIfEqual = function () {
    test("Incomplete jump instruction", "4", [4]);
    test("Jump if equal instruction with equal values", "4 5 6 100 1 1 1 1 9", [4, 5, 6, 100, 1, 1, 1, 1, 9]);
    test("Jump if equal instruction without equal values", "4 5 6 9 1 2 1 1 9", [9, 5, 6, 9, 1, 2, 1, 1, 9]);
    test("Jump if equal multiple instructions", "4 1 1 4 2 4 3 9", [4, 1, 1, 4, 2, 4, 3, 9]);
    test("Jump if equal multiple instructions", "4 1 1 4 2 4 3 8 9", [4, 1, 1, 4, 2, 4, 3, 8, 9]);
    test("Incomplete jump if equal instruction after valid jump if equal", "4 2 2 5 4 1 3", [4, 2, 2, 5, 4, 1, 3]);
    test("Out of bounds", "4 1 1 10", [4, 1, 1, 10]);
    test("Infinity jump", "4 1 1 1", [4, 1, 1, 1]);
};

const jumpIfLessThan = function () {
    test("Incomplete jump instruction", "5", [5]);
    test("Jump if less than instruction if first value is smaller", "5 5 6 9 1 2 1 1 9", [5, 5, 6, 9, 1, 2, 1, 1, 9]);
    test("Jump if less than instruction if first value is not smaller", "5 5 6 9 2 1 1 1 9", [0, 5, 6, 9, 2, 1, 1, 1, 9]);
    test("Jump if less than multiple instructions", "5 2 1 5 2 4 3 9", [5, 2, 1, 5, 2, 4, 3, 9, 4]);
    test("Jump if less than multiple instructions", "5 2 1 5 2 4 3 8 9", [5, 2, 1, 5, 2, 4, 3, 4, 9]);
    test("Incomplete jump if less than instruction after valid jump if less than", "5 2 1 5 5 1 2", [5, 2, 1, 5, 5, 1, 2]);
    test("Out of bounds", "5 2 1 10", [5, 2, 1, 10]);
    test("Infinity jump", "5 2 1 1", [5, 2, 1, 1]);
};

const labels = function () {
    test("Label", "   1 3   n1:2 6 1   0 n1 1 n2:1 2 n2    9 9   ", [3, 3, 2, 6, 1, 5, 3, 1, 4, 2, 9, 9, 9]);
    test("Label calling before initialization", "1 3 n1 n1:2 9", [1, 6, 4, 2, 9]);
};

const mixAll = function () {
    test("Addition, subtration and halt", "1 2 3 4 2 3 2 1 2 3 4 1 9 1 2 3 4", [-2, 2, 3, 5, 2, 3, 2, 1, 2, 3, 4, 1, 9, 1, 2, 3, 4]);
    test("Addition, subtration and jump", "2 1 3 4 1 2 3 8 3 11 9", [2, 1, 3, -1, 1, 2, 3, 4, 3, 11, 9]);
    test("Addition and jump and jump if equal", "3 3 4 1 1 7 4 1 3 100 1 1 1 14 9", [3, 3, 4, 1, 1, 7, 4, 1, 3, 100, 1, 1, 1, 6, 9]);
    test("Addition and jump and jump if equal", "3 3 5 1 1 100", [3, 3, 5, 1, 1, 100]);
};

const testAll = function () {
    console.log("\n--------Empty string--------\n");
    testEmptyString();
    console.log("\n--------Halt--------\n");
    halt();
    console.log("\n--------Add--------\n");
    add();
    console.log("\n--------Subtraction--------\n");
    subtract();
    console.log("\n--------Jump--------\n");
    jump();
    console.log("\n--------Jump If Equal--------\n");
    jumpIfEqual();
    console.log("\n--------Jump If Less Than--------\n");
    jumpIfLessThan();
    console.log("\n--------Labels--------\n");
    labels();
    console.log("\n--------Mixed--------\n");
    mixAll();
};

testAll();