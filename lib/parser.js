const getLabelIndexes = function (instructions) {
    const labelIndexes = {};

    for (const element of instructions) {
        if (element.includes(':')) {
            const labelName = element.slice(0, element.indexOf(':'));
            const labelIndex = String(instructions.indexOf(element) + 1);

            labelIndexes[labelName] = labelIndex;
        }
    }

    return labelIndexes;
};

const replaceLabels = function (instructions, labelIndexes) {
    const resolvedInstructions = [];
    const keys = Object.keys(labelIndexes);

    for (const element of instructions) {
        if (element.includes(':')) {
            const labelValue = element.slice(element.indexOf(':') + 1, element.length);

            resolvedInstructions.push(labelValue);
        } else {
            for (let j = 0; j < keys.length; j++) {
                if (element === keys[j]) {
                    resolvedInstructions.push(labelIndexes[keys[j]]);
                    break;
                }
            }
        }
        if (Number.isInteger(Number(element))) { resolvedInstructions.push(element); };
    }

    return resolvedInstructions;
};

const stringToNumArray = function (program) {
    const stringArray = program.split(" ");
    const labelIndexes = getLabelIndexes(stringArray);
    const instructions = replaceLabels(stringArray, labelIndexes);
    const numbers = [];

    for (const char of instructions) {
        if (char !== '') {
            numbers.push(Number(char));
        };
    };

    return numbers;
};

module.exports = {
    stringToNumArray,
};