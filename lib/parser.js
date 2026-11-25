const getLabel = function (program) {
    const labelIndexes = {};

    for (const element of program) {
        if (element.includes(':')) {
            const labelName = element.slice(0, element.indexOf(':'));
            const labelIndex = program.indexOf(element) + 1;
            labelIndexes[labelName] = labelIndex;
        }
    }

    return labelIndexes;
};

const replaceLabel = function (program, labels) {
    const result = [];
    const keys = Object.keys(labels);

    for (const element of program) {
        if (element.includes(':')) {
            const labelValue = element.slice(element.indexOf(':') + 1);
            result.push(labelValue);
        } else if (keys.includes(element)) {
            result.push(labels[element]);
        } else if (element !== '' && !isNaN(element)) {
            result.push(element);
        };
    }

    return result;
};

const stringToNumArray = function (program) {
    const stringArray = program.split(" ");
    const labels = getLabel(stringArray);
    const resolved = replaceLabel(stringArray, labels);
    const numbers = [];

    for (const char of resolved) {
        numbers.push(Number(char));
    };

    return numbers;
};

module.exports = {
    stringToNumArray,
};