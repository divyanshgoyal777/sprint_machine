const OPCODES = {
  ADD: 1,
  SUB: 2,
  HALT: 9,
};

const ADDRESS_OFFSET = 1;

const stringToNumArray = function (program) {
  const stringArray = program.split(" ");
  const numbers = [];

  for (const char of stringArray) {
    if (char !== '') numbers.push(Number(char));
  }

  return numbers;
};

function isInsideBound(array, ...indexes) {
  for (const idx of indexes) {
    const isInBound = idx >= 0 && idx < array.length;
    if (!isInBound) return false;
  }

  return true;
}

function add(numbers, i) {
  if (i + 3 >= numbers.length) return false;

  const firstAddress = numbers[i + 1] - ADDRESS_OFFSET;
  const secondAddress = numbers[i + 2] - ADDRESS_OFFSET;
  const resultAddress = numbers[i + 3] - ADDRESS_OFFSET;

  if (isInsideBound(numbers, firstAddress, secondAddress, resultAddress)) {
    numbers[resultAddress] = numbers[firstAddress] + numbers[secondAddress];
    return true;
  }

  return false;
}

function sub(numbers, i) {
  if (i + 3 >= numbers.length) return false;

  const firstAddress = numbers[i + 1] - ADDRESS_OFFSET;
  const secondAddress = numbers[i + 2] - ADDRESS_OFFSET;
  const resultAddress = numbers[i + 3] - ADDRESS_OFFSET;

  if (isInsideBound(numbers, firstAddress, secondAddress, resultAddress)) {
    numbers[resultAddress] = numbers[firstAddress] - numbers[secondAddress];
    return true;
  }

  return false;
}

function interpret(program) {
  const numbers = stringToNumArray(program);

  for (let i = 0; i < numbers.length; i++) {
    switch (numbers[i]) {
      case OPCODES.ADD:
        if (!add(numbers, i)) return numbers;
        i += 3;
        break;

      case OPCODES.SUB:
        if (!sub(numbers, i)) return numbers;
        i += 3;
        break;

      case OPCODES.HALT:
        return numbers;

      default:
        return numbers;

    }
  }

  return numbers;
}

module.exports = { interpret };
