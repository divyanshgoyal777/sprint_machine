const { ADDRESS_OFFSET } = require("./constants");

const isOutOfBound = function (array, idx) {
    const startIndex = 0;
    return idx < startIndex || idx > array.length;
};

const isInsideBound = function (array, ...indexes) {
    for (const idx of indexes) {
        if (isOutOfBound(array, idx)) {
            return false;
        }
    }

    return true;
};

const getAddress = function (numbers, i, offset) {
    return numbers[i + offset] - ADDRESS_OFFSET;
};

const isMaxJumpReached = function (jumpCount, threshold) {
    return jumpCount >= threshold;
};

module.exports = {
    isInsideBound,
    getAddress,
    isMaxJumpReached,
};