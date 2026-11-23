const OPCODES = {
  ADD: 1,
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

function add(numbers, i) {
  if (i + 3 >= numbers.length) return false;

  const firstAddress = numbers[i + 1] - ADDRESS_OFFSET;
  const secondAddress = numbers[i + 2] - ADDRESS_OFFSET;
  const resultAddress = numbers[i + 3] - ADDRESS_OFFSET;

  numbers[resultAddress] = numbers[firstAddress] + numbers[secondAddress];

  return true;
}

function interpret(program) {
  const numbers = stringToNumArray(program);

  for (let i = 0; i < numbers.length; i++) {
    switch (numbers[i]) {
      case OPCODES.ADD:
        if (!add(numbers, i)) return numbers;
        i += 3;
        break;

      case OPCODES.HALT:
        return numbers;
    }
  }

  return numbers;
}

module.exports = { interpret };
