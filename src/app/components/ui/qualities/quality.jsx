import React from "react";
import PropTypes from "prop-types";

const colorMap = {
    primary: "var(--quality-primary)",
    secondary: "var(--quality-secondary)",
    success: "var(--quality-success)",
    danger: "var(--quality-danger)",
    info: "var(--quality-info)",
    dark: "var(--quality-dark)"
};

const Quality = ({ color, name, _id }) => {
    return (
        <span className="quality-pill" style={{ background: colorMap[color] }}>
            {name}
        </span>
    );
};

Quality.propTypes = {
    color: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    _id: PropTypes.string.isRequired
};

export default Quality;
