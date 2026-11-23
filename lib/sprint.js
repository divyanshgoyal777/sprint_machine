const stringToNumArray = function (string) {
  const stringArray = string.split(" ");
  const numbers = [];

  for (const number of stringArray) {
    numbers.push(Number(number));
  }

  return numbers;
};

function interpret(program) {
  const numbers = stringToNumArray(program);

  for (const num of numbers) {
    if (num === 9) return numbers;
  }

  return numbers;
}

module.exports = { interpret };
