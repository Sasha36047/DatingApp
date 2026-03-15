import React from "react";
import PropTypes from "prop-types";

const SelectField = ({ label, options, value, onChange, error, name, defaultOption }) => {
    const handleChange = ({ target }) => {
        onChange({ name: target.name, value: target.value });
    };

    return (
        <div className="mb-4">
            <label htmlFor={name} className="app-field-label">
                {label}
            </label>
            <select
                className={`form-select app-input ${error ? "is-invalid" : ""}`}
                name={name}
                id={name}
                value={value}
                onChange={handleChange}
            >
                <option disabled value="">
                    {defaultOption}
                </option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>
    );
};

SelectField.propTypes = {
    label: PropTypes.string,
    options: PropTypes.array,
    value: PropTypes.string,
    onChange: PropTypes.func,
    error: PropTypes.string,
    name: PropTypes.string,
    defaultOption: PropTypes.string
};

export default SelectField;
