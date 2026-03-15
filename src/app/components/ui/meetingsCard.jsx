import React from "react";
import PropTypes from "prop-types";

const MeetingsCard = ({ value }) => {
    return (
        <div className="app-surface profile-card metric-card">
            <span className="soft-pill">Активность</span>
            <h3 className="profile-card__title mt-3">Сколько знакомств</h3>
            <div className="metric-card__value">{value}</div>
        </div>
    );
};

MeetingsCard.propTypes = {
    value: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
};

export default MeetingsCard;
