const getLabel = function (program) {
    const labelIndexes = {};

    for (const element of program) {
        if (element.includes(':')) {
            const labelName = element.split(":")[0];
            const labelIndex = program.indexOf(element) + 1;
            labelIndexes[labelName] = labelIndex;
        }
    }

    return labelIndexes;
};

const replaceLabel = function (program, labels) {
    const result = [];

    for (const element of program) {
        const key = element.split(":").at(-1);
        const num = key in labels ? labels[key] : Number(key);
        if (Number.isFinite(num) && element !== "") {
            result.push(num);
        }
    }

    return result;
};

const stringToNumArray = function (program) {
    const stringArray = program.trim().split(/\s+/);
    const labels = getLabel(stringArray);
    const resolved = replaceLabel(stringArray, labels);

    return resolved;
};

module.exports = {
    stringToNumArray,
};