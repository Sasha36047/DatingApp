import { useState } from "react";
import PropTypes from "prop-types";

const AddCommentForm = ({ onSubmit }) => {
    const [data, setData] = useState({
        userId: "",
        content: ""
    });
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event) => {
        const nextValue = event.target.value;

        setData((prevState) => ({
            ...prevState,
            content: nextValue
        }));

        if (nextValue.trim()) {
            setError("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!data.content.trim()) {
            setError("Напиши комментарий перед отправкой");
            return;
        }

        setIsSubmitting(true);
        await onSubmit({ ...data, content: data.content.trim() });
        setData({ ...data, content: "" });
        setError("");
        setIsSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
                <label htmlFor="commentField" className="app-field-label">
                    Новый комментарий
                </label>
                <textarea
                    className={`form-control app-textarea ${error ? "is-invalid" : ""}`}
                    id="commentField"
                    rows="4"
                    name="content"
                    value={data.content}
                    onChange={handleChange}
                    placeholder="Напиши комментарий..."
                    disabled={isSubmitting}
                ></textarea>
                {error && <div className="invalid-feedback d-block">{error}</div>}
            </div>
            <button
                type="submit"
                className="app-btn app-btn-primary"
                disabled={isSubmitting || !data.content.trim()}
            >
                {isSubmitting ? "Отправка..." : "Опубликовать"}
            </button>
        </form>
    );
};

AddCommentForm.propTypes = {
    onSubmit: PropTypes.func.isRequired
};

export default AddCommentForm;
