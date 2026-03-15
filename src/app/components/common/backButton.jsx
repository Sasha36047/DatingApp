import { useNavigate } from "react-router-dom";

const BackHistoryButton = () => {
    const navigate = useNavigate();

    return (
        <button
            className="app-btn app-btn-secondary"
            onClick={() => navigate(-1)}
            aria-label="Вернуться назад"
            type="button"
        >
            <i className="bi bi-arrow-left"></i>
            Назад
        </button>
    );
};

export default BackHistoryButton;
