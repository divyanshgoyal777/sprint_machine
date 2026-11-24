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

const stringToNumArray = function (program) {
  const stringArray = program.split(" ");
  const numbers = [];

  for (const char of stringArray) {
    if (char !== '') numbers.push(Number(char));
  }

  return numbers;
};

const isOutOfBound = function (array, idx) {
  return idx < 0 || idx > array.length;
};

const isInsideBound = function (array, ...indexes) {
  for (const idx of indexes) {
    if (isOutOfBound(array, idx)) return false;
  }

  return true;
};

const getAddress = function (numbers, i, offset) {
  return numbers[i + offset] - ADDRESS_OFFSET;
};

const executeArithmeticOperation = function (numbers, i, totalArguments, operator) {
  if (i + totalArguments >= numbers.length) return false;

  const firstAddress = getAddress(numbers, i, 1);
  const secondAddress = getAddress(numbers, i, 2);
  const resultAddress = getAddress(numbers, i, 3);

  if (isInsideBound(numbers, firstAddress, secondAddress, resultAddress)) {
    numbers[resultAddress] = eval(`${numbers[firstAddress]} ${operator} ${numbers[secondAddress]}`);
    return true;
  }

  return false;
};

const executeAddition = function (numbers, i) {
  return executeArithmeticOperation(numbers, i, INSTRUCTION_ARGUMENTS.ADD, '+');
};

const executeSubtraction = function (numbers, i) {
  return executeArithmeticOperation(numbers, i, INSTRUCTION_ARGUMENTS.SUB, '-');
};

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
