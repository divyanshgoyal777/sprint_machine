const stringToNumArray = function (program) {
  const stringArray = program.split(" ");
  const numbers = [];

  for (const char of stringArray) {
    if (char !== '') numbers.push(Number(char));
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
