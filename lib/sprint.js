const { OPCODES, INSTRUCTION_LENGTH, INSTRUCTION_ARGUMENTS } = require("./constants");
const { stringToNumArray } = require("./parser");
const { executeAddition, executeSubtraction } = require("./operations");
const { getAddress, isMaxJumpReached } = require("./memory");

const interpret = function (program) {
  const numbers = stringToNumArray(program);
  const threshold = 1000;
  let i = 0;
  let jumpCount = 0;

  while (true) {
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
        if (i + INSTRUCTION_ARGUMENTS.JUMP >= numbers.length || isMaxJumpReached(jumpCount, threshold)) { return numbers; }
        i = getAddress(numbers, i, INSTRUCTION_ARGUMENTS.JUMP);
        jumpCount++;
        break;

      case OPCODES.HALT:
        return numbers;

      default:
        return numbers;

    }
  }
};

module.exports = { interpret };