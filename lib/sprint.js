const { OPCODES, INSTRUCTION_LENGTH, INSTRUCTION_ARGUMENTS } = require("./constants");
const { stringToNumArray } = require("./parser");
const { executeAddition, executeSubtraction, executeJumpIfEqual, executeJumpIfLessThan } = require("./operations");
const { getAddress } = require("./memory");

const interpret = function (program) {
  const numbers = stringToNumArray(program);
  const threshold = 1000;
  let i = 0;
  let iteration = 0;

  while (iteration <= threshold) {
    switch (numbers[i]) {
      case OPCODES.ADD:
        if (!executeAddition(numbers, i)) { return numbers; }
        i += INSTRUCTION_LENGTH.ADD;
        break;

      case OPCODES.SUB:
        if (!executeSubtraction(numbers, i)) { return numbers; }
        i += INSTRUCTION_LENGTH.SUB;
        break;

      case OPCODES.JUMP:
        if (i + INSTRUCTION_ARGUMENTS.JUMP >= numbers.length) { return numbers; }
        i = getAddress(numbers, i, INSTRUCTION_ARGUMENTS.JUMP);
        break;

      case OPCODES.JUMPIFEQUAL:
        if (i + INSTRUCTION_ARGUMENTS.JUMPIFEQUAL >= numbers.length) { return numbers; }
        i = executeJumpIfEqual(numbers, i) || i + INSTRUCTION_LENGTH.JUMPIFEQUAL;
        break;

      case OPCODES.JUMPIFLESSTHAN:
        if (i + INSTRUCTION_ARGUMENTS.JUMPIFLESSTHAN >= numbers.length) { return numbers; }
        i = executeJumpIfLessThan(numbers, i) || i + INSTRUCTION_LENGTH.JUMPIFLESSTHAN;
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