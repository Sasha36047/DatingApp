import React from "react";
import PropTypes from "prop-types";
import Qualities from "./qualities";

const QualitiesCard = ({ data }) => {
    return (
        <div className="app-surface profile-card">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="profile-card__title mb-0">Интересы и черты</h3>
                <span className="soft-pill">Профиль</span>
            </div>
            <div className="qualities-row">
                <Qualities qualities={data} />
            </div>
        </div>
    );
};

QualitiesCard.propTypes = {
    data: PropTypes.array
};

export default QualitiesCard;
