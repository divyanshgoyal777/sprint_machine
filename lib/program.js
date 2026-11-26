const { stringToNumArray } = require("./parser");

const getMachine = function (program) {
    return { memory: [0, ...program], ip: 1 };
};

const isOutOfBound = function (array, index) {
    const startIndex = 0;
    return index < startIndex || index > array.length;
};

const isInsideBound = function (array, ...indices) {
    for (const index of indices) {
        if (isOutOfBound(array, index)) {
            return false;
        }
    }

    return true;
};

const add = function (machine) {
    const [firstAddress, secondAddress, resultAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 5);

    if (!isInsideBound(machine.memory, firstAddress, secondAddress, resultAddress)) return machine;

    machine.memory[resultAddress] = machine.memory[firstAddress] + machine.memory[secondAddress];
    machine.ip += 4;
};

const sub = function (machine) {
    const [firstAddress, secondAddress, resultAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 5);

    if (!isInsideBound(machine.memory, firstAddress, secondAddress, resultAddress)) return machine;

    machine.memory[resultAddress] = machine.memory[firstAddress] - machine.memory[secondAddress];
    machine.ip += 4;
};

const jump = function (machine) {
    const [jumpAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 2);
    machine.ip = jumpAddress;
};

const jumpIfEqual = function (machine) {
    const [firstAddress, secondAddress, jumpAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 5);

    if (!isInsideBound(machine.memory, firstAddress, secondAddress)) return machine;

    machine.ip = machine.memory[firstAddress] === machine.memory[secondAddress] ? jumpAddress : machine.ip + 4;
};

const jumpIfLessThan = function (machine) {
    const [firstAddress, secondAddress, jumpAddress] = machine.memory.slice(machine.ip + 1, machine.ip + 5);

    if (!isInsideBound(machine.memory, firstAddress, secondAddress)) return machine;

    machine.ip = machine.memory[firstAddress] < machine.memory[secondAddress] ? jumpAddress : machine.ip + 4;
};

const interpret = function (program) {
    const machine = getMachine(stringToNumArray(program));
    let iteration = 0;

    while (iteration <= 1000) {
        switch (machine.memory[machine.ip]) {
            case 1:
                add(machine);
                break;
            case 2:
                sub(machine);
                break;
            case 3:
                jump(machine);
                break;
            case 4:
                jumpIfEqual(machine);
                break;
            case 5:
                jumpIfLessThan(machine);
                break;
            case 9:
                return machine;
            default:
                return machine;
        }
        iteration++;
    }
    return machine;
};

module.exports = {
    interpret,
};