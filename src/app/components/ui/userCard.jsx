import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const UserCard = ({ user }) => {
    const navigate = useNavigate();
    const avatarSeed =
        user?._id || user?.name?.replace(/\s+/g, "") || "default";

    return (
        <div className="app-surface profile-card profile-card--hero">
            <button
                className="profile-card__settings"
                onClick={() => navigate("edit")}
                type="button"
            >
                <i className="bi bi-gear"></i>
            </button>
            <img
                src={`https://api.dicebear.com/7.x/notionists/svg?seed=${avatarSeed}`}
                className="profile-card__avatar"
                width="140"
                height="140"
                alt={`Аватар ${user?.name || "пользователя"}`}
            />
            <div className="profile-card__content">
                <span className="profile-card__eyebrow">Профиль</span>
                <h2>{user.name}</h2>
                <p>{user.profession?.name}</p>
                <div className="profile-card__rating">
                    <span>
                        <i className="bi bi-star-fill"></i>
                        {user.rate}
                    </span>
                    <span>
                        <i className="bi bi-envelope"></i>
                        {user.email}
                    </span>
                </div>
            </div>
        </div>
    );
};

UserCard.propTypes = {
    user: PropTypes.shape({
        _id: PropTypes.string,
        name: PropTypes.string,
        profession: PropTypes.object,
        rate: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
        email: PropTypes.string
    })
};

export default UserCard;
