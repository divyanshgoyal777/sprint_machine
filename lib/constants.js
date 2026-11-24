const OPCODES = {
    ADD: 1,
    SUB: 2,
    HALT: 9,
};

const ADDRESS_OFFSET = 1;

const INSTRUCTION_LENGTH = {
    ADD: 4,
    SUB: 4,
};

const INSTRUCTION_ARGUMENTS = {
    ADD: 3,
    SUB: 3,
};

module.exports = {
    OPCODES,
    ADDRESS_OFFSET,
    INSTRUCTION_LENGTH,
    INSTRUCTION_ARGUMENTS,
};