import React from "react";
import PropTypes from "prop-types";

const SearchStatus = ({ length }) => {
    const renderPhrase = (number) => {
        const lastOne = Number(number.toString().slice(-1));
        if (number > 4 && number < 15) return "человек";
        if ([2, 3, 4].includes(lastOne)) return "человека";
        if (lastOne === 1) return "человек";
        return "человек";
    };

    return (
        <p className="page-subtitle mb-0">
            {length > 0
                ? `${length} ${renderPhrase(length)} в ленте анкет`
                : "Ничего не найдено"}
        </p>
    );
};

SearchStatus.propTypes = {
    length: PropTypes.number
};

export default SearchStatus;
