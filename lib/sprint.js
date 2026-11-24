const { OPCODES, INSTRUCTION_LENGTH } = require("./constants");
const { stringToNumArray } = require("./parser");
const { executeAddition, executeSubtraction } = require("./operations");

const interpret = function (program) {
  const numbers = stringToNumArray(program);
  let i = 0;

  while (true) {
    switch (numbers[i]) {
      case OPCODES.ADD:
        if (!executeAddition(numbers, i)) return numbers;
        i += INSTRUCTION_LENGTH.ADD;
        break;

      case OPCODES.SUB:
        if (!executeSubtraction(numbers, i)) return numbers;
        i += INSTRUCTION_LENGTH.SUB;
        break;

      case OPCODES.HALT:
        return numbers;

      default:
        return numbers;

    }
  }
};

module.exports = { interpret };