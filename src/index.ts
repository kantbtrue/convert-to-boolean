/**
 * Testing the number is a float number.
 */
function isFloatNumber(num: number): boolean {
    return Number(num) === num && num % 1 !== 0;
}

/**
 * Convert any valueue into a boolean valueue.
 *
 * @param {*} value A mixed valueue.
 */
function convertToBoolean(value: unknown): boolean {
    let result: boolean;
    const valueType = typeof value;
    if ("boolean" === valueType) {
        result = (value as boolean);
    } else {
        switch (valueType) {
            case "undefined":
                result = false;
                break;
            case "object":
                if (Object.is(value, null)) {
                    result = false;
                } else if (Array.isArray(value)) {
                    if (0 === value.length) {
                        result = false;
                    } else {
                        result = true;
                    }
                } else if (0 === Object.keys(value as string).length) {
                    result = false;
                } else {
                    result = true;
                }
                break;
            case "number":
            case "string":
                if ("string" === valueType) {
                    if (0 === (value as string).length) {
                        return false;
                    } else {
                        if (Object.is(parseInt(value as string), NaN)) {
                            return true;
                        }

                        if (0 === parseInt(value as string)) {
                            return false;
                        }

                        return true;
                    }
                }

                if (!Number.isFinite(value)) {
                    return false;
                }

                if (isFloatNumber(value as number)) {
                    return (value as number) > 0;
                }

                if (0 >= Number(value)) {
                    result = false;
                } else {
                    result = true;
                }

                break;
            case "bigint":
            case "symbol":
                result = true;
                break;
            case "function":
                if ("undefined" === typeof (value as () => void)()) {
                    result = false;
                } else {
                    result = true;
                }
                break;
        }
    }
    return result;
}
export default convertToBoolean;
