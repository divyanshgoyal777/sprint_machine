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

  const first = numbers[numbers[i + 1] - 1];
  const second = numbers[numbers[i + 2] - 1];
  const resultCell = numbers[i + 3];

  numbers[resultCell - 1] = first + second;

  return true;
}

function interpret(program) {
  const numbers = stringToNumArray(program);

  for (let i = 0; i < numbers.length; i++) {
    switch (numbers[i]) {
      case 1:
        if (!add(numbers, i)) return numbers;

        i += 3;
        break;
      case 9:
        return numbers;
    }
  }

  return numbers;
}

module.exports = { interpret };
