const stringToNumArray = function (program) {
  const stringArray = program.split(" ");
  const numbers = [];

  for (const char of stringArray) {
    if (char !== '') numbers.push(Number(char));
  }

  return numbers;
};

function add(a, b) {
  return a + b;
}

function interpret(program) {
  const numbers = stringToNumArray(program);

  for (let i = 0; i < numbers.length; i++) {
    switch (numbers[i]) {
      case 1:
        const result = add(numbers[i + 1], numbers[i + 2]);

        if (isNaN(result)) {
          return numbers;
        }

        numbers[i + 3] = result;
        i += 3;
        break;
      case 9:
        return numbers;
    }
  }

  return numbers;
}

module.exports = { interpret };
