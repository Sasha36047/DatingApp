import React from "react";
import PropTypes from "prop-types";

const RadioField = ({ options, value, onChange, name, label }) => {
    const handleChange = ({ target }) => {
        onChange({ name: target.name, value: target.value });
    };

    return (
        <div className="mb-4">
            <label className="app-field-label d-block">{label}</label>
            <div className="radio-grid">
                {options.map((option) => (
                    <label className="radio-card" key={option.value}>
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={option.value === value}
                            onChange={handleChange}
                        />
                        <span>{option.name}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

RadioField.propTypes = {
    options: PropTypes.array,
    value: PropTypes.string,
    onChange: PropTypes.func,
    name: PropTypes.string,
    label: PropTypes.string
};

export default RadioField;
