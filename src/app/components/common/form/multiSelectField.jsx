import React from "react";
import Select from "react-select";
import PropTypes from "prop-types";
import useTheme from "../../../hooks/useTheme";

const MultiSelectField = ({ options, onChange, defaultValue, name, label }) => {
    const { theme } = useTheme();

    const customStyles = {
        control: (base, state) => ({
            ...base,
            minHeight: 52,
            borderRadius: 18,
            backgroundColor: theme === "dark" ? "#121829" : "#f8fafc",
            borderColor: state.isFocused ? "#7c3aed" : theme === "dark" ? "#334155" : "#dbe4ff",
            boxShadow: "none"
        }),
        menu: (base) => ({
            ...base,
            borderRadius: 18,
            backgroundColor: theme === "dark" ? "#121829" : "#ffffff",
            overflow: "hidden"
        }),
        multiValue: (base) => ({
            ...base,
            borderRadius: 999,
            background: theme === "dark" ? "rgba(124, 58, 237, 0.2)" : "rgba(124, 58, 237, 0.1)"
        }),
        singleValue: (base) => ({
            ...base,
            color: theme === "dark" ? "#f8fafc" : "#0f172a"
        }),
        input: (base) => ({
            ...base,
            color: theme === "dark" ? "#f8fafc" : "#0f172a"
        }),
        option: (base, state) => ({
            ...base,
            backgroundColor: state.isFocused
                ? theme === "dark"
                    ? "rgba(124, 58, 237, 0.24)"
                    : "rgba(124, 58, 237, 0.1)"
                : theme === "dark"
                ? "#121829"
                : "#ffffff",
            color: theme === "dark" ? "#f8fafc" : "#0f172a"
        })
    };

    const handleChange = (value) => {
        onChange({ name, value });
    };

    return (
        <div className="mb-4">
            <label className="app-field-label d-block">{label}</label>
            <Select
                isMulti
                closeMenuOnSelect={false}
                options={options}
                onChange={handleChange}
                value={defaultValue}
                styles={customStyles}
                classNamePrefix="react-select"
            />
        </div>
    );
};

MultiSelectField.propTypes = {
    options: PropTypes.array,
    onChange: PropTypes.func,
    defaultValue: PropTypes.array,
    name: PropTypes.string,
    label: PropTypes.string
};

export default MultiSelectField;
