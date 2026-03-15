import { orderBy } from "lodash";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CommentsList, { AddCommentForm } from "../common/comments";
import api from "../../api";

const Comments = () => {
    const { userId } = useParams();
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const fetchComments = async () => {
            setIsLoading(true);
            const data = await api.comments.fetchCommentsForUser(userId);
            if (isMounted) {
                setComments(data || []);
                setIsLoading(false);
            }
        };

        if (userId) fetchComments();

        return () => {
            isMounted = false;
        };
    }, [userId]);

    const handleSubmit = async (data) => {
        const newComment = await api.comments.add({ ...data, pageId: userId });
        setComments((prevState) => [...prevState, newComment]);
    };

    const handleRemoveComment = async (id) => {
        await api.comments.remove(id);
        setComments((prevState) => prevState.filter((item) => item._id !== id));
    };

    const sortedComments = orderBy(comments, ["created_at"], ["desc"]);

    return (
        <div className="d-grid gap-4">
            <div className="app-surface comments-card">
                <div className="comments-card__head">
                    <div>
                        <span className="hero-badge">Общение</span>
                        <h2 className="page-title mt-3 mb-1">Комментарии</h2>
                        <p className="page-subtitle mb-0">
                            Оставь сообщение, чтобы поддержать разговор и лучше узнать человека.
                        </p>
                    </div>
                    <span className="soft-pill">{sortedComments.length} шт.</span>
                </div>
                <div className="mt-4">
                    <AddCommentForm onSubmit={handleSubmit} />
                </div>
            </div>

            <div className="app-surface comments-card">
                {isLoading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status"></div>
                    </div>
                ) : (
                    <CommentsList
                        comments={sortedComments}
                        onRemove={handleRemoveComment}
                    />
                )}
            </div>
        </div>
    );
};

export default Comments;
