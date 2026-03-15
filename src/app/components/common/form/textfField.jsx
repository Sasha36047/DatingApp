import { useState } from "react";
import PropTypes from "prop-types";

const TextField = ({
    label,
    type = "text",
    name,
    value = "",
    onChange,
    error,
    placeholder = ""
}) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = ({ target }) => {
        onChange({ name: target.name, value: target.value });
    };

    const inputType = type === "password" && showPassword ? "text" : type;

    return (
        <div className="mb-4">
            <label htmlFor={name} className="app-field-label">
                {label}
            </label>
            <div className={`input-group has-validation ${type === "password" ? "app-input-group-password" : ""}`}>
                <input
                    type={inputType}
                    id={name}
                    name={name}
                    value={value}
                    onChange={handleChange}
                    className={`form-control app-input ${error ? "is-invalid" : ""}`}
                    placeholder={placeholder}
                    autoComplete={type === "password" ? "current-password" : name}
                />
                {type === "password" && (
                    <button
                        className="app-input-toggle"
                        type="button"
                        onClick={() => setShowPassword((prevState) => !prevState)}
                        aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                    >
                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                    </button>
                )}
                {error && <div className="invalid-feedback">{error}</div>}
            </div>
        </div>
    );
};

TextField.propTypes = {
    label: PropTypes.string,
    type: PropTypes.string,
    name: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    onChange: PropTypes.func.isRequired,
    error: PropTypes.string,
    placeholder: PropTypes.string
};

export default TextField;
