export function validator(data, config) {
    const errors = {};

    const isEmpty = (value) => {
        if (typeof value === "boolean") return !value;
        if (Array.isArray(value)) return value.length === 0;
        if (value === null || value === undefined) return true;
        if (typeof value === "string") return value.trim() === "";
        return false;
    };

    function validate(validateMethod, value, rule) {
        let statusValidate = false;

        switch (validateMethod) {
            case "isRequired":
                statusValidate = isEmpty(value);
                break;
            case "isEmail": {
                const emailRegEx = /^\S+@\S+\.\S+$/;
                statusValidate = !emailRegEx.test(String(value).trim());
                break;
            }
            case "isCapitalSymbol": {
                const capitalRegEx = /[A-ZА-ЯЁ]+/;
                statusValidate = !capitalRegEx.test(String(value));
                break;
            }
            case "isContainDigit": {
                const digitRegEx = /\d+/;
                statusValidate = !digitRegEx.test(String(value));
                break;
            }
            case "min":
                statusValidate = String(value).trim().length < rule.value;
                break;
            default:
                break;
        }

        if (statusValidate) return rule.message;
        return undefined;
    }

    for (const fieldName in config) {
        for (const validateMethod in config[fieldName]) {
            const error = validate(
                validateMethod,
                data[fieldName],
                config[fieldName][validateMethod]
            );

            if (error && !errors[fieldName]) {
                errors[fieldName] = error;
            }
        }
    }

    return errors;
}
