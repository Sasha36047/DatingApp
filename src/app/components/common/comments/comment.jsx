import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import userApi from "../../../api/fake.api/user.api";
import { displayDate } from "../../../utils/displayDate";

const Comment = ({
    content,
    created_at: createdAt,
    _id: id,
    userId,
    onRemove
}) => {
    const [userName, setUserName] = useState("Гость");

    useEffect(() => {
        let mounted = true;

        if (!userId) {
            setUserName("Гость");
            return () => {
                mounted = false;
            };
        }

        userApi.getById(userId).then((user) => {
            if (mounted && user?.name) setUserName(user.name);
        });

        return () => {
            mounted = false;
        };
    }, [userId]);

    const avatarSeed = userId || id;

    return (
        <div className="comment-card">
            <img
                src={`https://api.dicebear.com/7.x/notionists/svg?seed=${avatarSeed}`}
                alt={userName}
                className="comment-card__avatar"
            />
            <div className="comment-card__body">
                <div className="comment-card__head">
                    <div>
                        <strong>{userName}</strong>
                        <span>{displayDate(createdAt)}</span>
                    </div>
                    {onRemove && (
                        <button
                            className="comment-card__remove"
                            onClick={() => onRemove(id)}
                            type="button"
                            aria-label="Удалить комментарий"
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>
                    )}
                </div>
                <p className="mb-0">{content}</p>
            </div>
        </div>
    );
};

Comment.propTypes = {
    content: PropTypes.string,
    created_at: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    _id: PropTypes.string,
    userId: PropTypes.string,
    onRemove: PropTypes.func
};

export default Comment;
