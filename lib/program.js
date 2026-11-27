const { isInsideBound } = require("./memory");
const { stringToNumArray } = require("./parser");

const getMachine = function (program) {
    return { memory: [0, ...program], ip: 1, isHalt: false, isCorrupted: false };
};

const add = function (machine) {
    const [firstAddress, secondAddress, resultAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 5);

    if (!isInsideBound(machine.memory, firstAddress, secondAddress, resultAddress)) return machine;

    machine.memory[resultAddress] = machine.memory[firstAddress] + machine.memory[secondAddress];
    machine.ip += 4;

    return machine;
};

const sub = function (machine) {
    const [firstAddress, secondAddress, resultAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 5);

    if (!isInsideBound(machine.memory, firstAddress, secondAddress, resultAddress)) return machine;

    machine.memory[resultAddress] = machine.memory[firstAddress] - machine.memory[secondAddress];
    machine.ip += 4;

    return machine;
};

const jump = function (machine) {
    const [jumpAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 2);

    machine.ip = jumpAddress;

    return machine;
};

const jumpIfEqual = function (machine) {
    const [firstAddress, secondAddress, jumpAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 5);

    if (!isInsideBound(machine.memory, firstAddress, secondAddress)) return machine;

    machine.ip = machine.memory[firstAddress] === machine.memory[secondAddress] ? jumpAddress : machine.ip + 4;

    return machine;
};

const jumpIfLessThan = function (machine) {
    const [firstAddress, secondAddress, jumpAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 5);

    if (!isInsideBound(machine.memory, firstAddress, secondAddress)) return machine;

    machine.ip = machine.memory[firstAddress] < machine.memory[secondAddress] ? jumpAddress : machine.ip + 4;

    return machine;
};

const halt = function (machine) {
    machine.isHalt = true;

    return machine;
};

const canMachineExecute = function (machine) {
    return !machine.isHalt && !machine.isCorrupted;
};

const opcodes = {
    1: add,
    2: sub,
    3: jump,
    4: jumpIfEqual,
    5: jumpIfLessThan,
    9: halt,
};

const execute = function (machine) {
    const instruction = machine.memory[machine.ip];
    const operation = instruction in opcodes ? opcodes[instruction] : opcodes[9];

    return operation(machine);
};

const isIterationValid = function (threshold) {
    return threshold.currIteration <= threshold.maxIteration;
};

const interpret = function (program) {
    const threshold = { currIteration: 0, maxIteration: 1000 };
    let machine = getMachine(stringToNumArray(program));

    while (isIterationValid(threshold) && canMachineExecute(machine)) {
        machine = execute(machine);
        threshold.currIteration++;
    }

    return machine;
};

module.exports = {
    interpret,
};