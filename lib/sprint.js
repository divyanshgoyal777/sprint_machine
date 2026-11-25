const { OPCODES, INSTRUCTION_LENGTH, INSTRUCTION_ARGUMENTS } = require("./constants");
const { stringToNumArray } = require("./parser");
const { executeAddition, executeSubtraction, executeJumpIfEqual, executeJumpIfLessThan } = require("./operations");
const { getAddress } = require("./memory");

const interpret = function (program) {
  const numbers = stringToNumArray(program);
  const threshold = 1000;
  let index = 0;
  let iteration = 0;

  while (iteration <= threshold) {
    switch (numbers[index]) {
      case OPCODES.ADD:
        if (!executeAddition(numbers, index)) { return numbers; }
        index += INSTRUCTION_LENGTH.ADD;
        break;

      case OPCODES.SUB:
        if (!executeSubtraction(numbers, index)) { return numbers; }
        index += INSTRUCTION_LENGTH.SUB;
        break;

      case OPCODES.JUMP:
        if (index + INSTRUCTION_ARGUMENTS.JUMP >= numbers.length) { return numbers; }
        index = getAddress(numbers, index, INSTRUCTION_ARGUMENTS.JUMP);
        break;

      case OPCODES.JUMPIFEQUAL:
        if (index + INSTRUCTION_ARGUMENTS.JUMPIFEQUAL >= numbers.length) { return numbers; }
        index = executeJumpIfEqual(numbers, index) || index + INSTRUCTION_LENGTH.JUMPIFEQUAL;
        break;

      case OPCODES.JUMPIFLESSTHAN:
        if (index + INSTRUCTION_ARGUMENTS.JUMPIFLESSTHAN >= numbers.length) { return numbers; }
        index = executeJumpIfLessThan(numbers, index) || index + INSTRUCTION_LENGTH.JUMPIFLESSTHAN;
        break;

      case OPCODES.HALT:
        return numbers;

      default:
        return numbers;

    }
    iteration++;
  }

  return numbers;
};

module.exports = { interpret };