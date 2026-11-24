const OPCODES = {
    ADD: 1,
    SUB: 2,
    JUMP: 3,
    HALT: 9,
};

const ADDRESS_OFFSET = 1;

const INSTRUCTION_LENGTH = {
    ADD: 4,
    SUB: 4,
    JUMP: 2,
};

const INSTRUCTION_ARGUMENTS = {
    ADD: 3,
    SUB: 3,
    JUMP: 1,
};

module.exports = {
    OPCODES,
    ADDRESS_OFFSET,
    INSTRUCTION_LENGTH,
    INSTRUCTION_ARGUMENTS,
};