const stringToNumArray = function (string) {
  const stringArray = string.split(" ");
  const numbers = [];

  for (const number of stringArray) {
    numbers.push(Number(number));
  }

  return numbers;
};

function interpret(program) {
  if (program.length === 0) return [];

  const numbers = stringToNumArray(program);

  for (const num of numbers) {
    switch (num) {
      case 9:
        return numbers;
    }
  }

  return numbers;
}

module.exports = { interpret };
