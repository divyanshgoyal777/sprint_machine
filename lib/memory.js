const { ADDRESS_OFFSET } = require("./constants");

const isOutOfBound = function (array, index) {
    const startIndex = 0;
    return index < startIndex || index > array.length;
};

const isInsideBound = function (array, ...indices) {
    for (const index of indices) {
        if (isOutOfBound(array, index)) {
            return false;
        }
    }

    return true;
};

const getAddress = function (numbers, index, offset) {
    return numbers[index + offset] - ADDRESS_OFFSET;
};

const getAddresses = function (numbers, index, offsets) {
    const addresses = [];

    for (const offset of offsets) {
        addresses.push(getAddress(numbers, index, offset));
    }

    return addresses;
};

module.exports = {
    isInsideBound,
    getAddress,
    getAddresses,
};