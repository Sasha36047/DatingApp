import PropTypes from "prop-types";
import Comment from "./comment";

const CommentsList = ({ comments, onRemove }) => {
    if (!comments || comments.length === 0) {
        return (
            <div className="empty-comments-state">
                <i className="bi bi-chat-square-heart"></i>
                <p className="mb-0">Пока нет комментариев</p>
            </div>
        );
    }

    return (
        <div className="comments-list">
            {comments.map((comment) => (
                <Comment key={comment._id} {...comment} onRemove={onRemove} />
            ))}
        </div>
    );
};

CommentsList.propTypes = {
    comments: PropTypes.array,
    onRemove: PropTypes.func
};

export default CommentsList;
