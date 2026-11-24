const stringToNumArray = function (program) {
    const stringArray = program.split(" ");
    const numbers = [];

    for (const char of stringArray) {
        if (char !== '') {
            numbers.push(Number(char));
        };
    };

    return numbers;
};

module.exports = {
    stringToNumArray,
};