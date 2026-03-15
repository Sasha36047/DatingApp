import React from "react";
import PropTypes from "prop-types";

const BookMark = ({ status, ...rest }) => {
    return (
        <button {...rest} type="button" className="bookmark-button">
            <i className={`bi ${status ? "bi-bookmark-heart-fill" : "bi-bookmark"}`}></i>
        </button>
    );
};

BookMark.propTypes = {
    status: PropTypes.bool
};

export default BookMark;
