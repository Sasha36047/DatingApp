import React from "react";
import PropTypes from "prop-types";

const CheckBoxField = ({ value, onChange, name, children, error }) => {
    const handleChange = ({ target }) => {
        onChange({ name: target.name, value: target.checked });
    };

    return (
        <div className="mb-4">
            <label className={`checkbox-card ${error ? "checkbox-card--error" : ""}`}>
                <input
                    type="checkbox"
                    checked={value}
                    onChange={handleChange}
                    name={name}
                />
                <span>{children}</span>
            </label>
            {error && <div className="invalid-feedback d-block">{error}</div>}
        </div>
    );
};

CheckBoxField.propTypes = {
    value: PropTypes.bool,
    onChange: PropTypes.func,
    name: PropTypes.string,
    children: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
    error: PropTypes.string
};

export default CheckBoxField;
