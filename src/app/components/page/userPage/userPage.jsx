import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api";
import UserCard from "../../ui/userCard";
import QualitiesCard from "../../ui/qualitiesCard";
import MeetingsCard from "../../ui/meetingsCard";
import Comments from "../../ui/comments";

const UserPage = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!userId) {
            setError("ID пользователя не указан");
            setIsLoading(false);
            return;
        }

        const loadUser = async () => {
            try {
                setIsLoading(true);
                const data = await api.users.getById(userId);
                setUser(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        loadUser();
    }, [userId]);

    if (isLoading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status"></div>
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="container py-5">
                <div className="app-surface text-center p-5">
                    <h2 className="mb-3">Не удалось открыть профиль</h2>
                    <p className="page-subtitle mb-4">{error || "Пользователь не найден"}</p>
                    <button
                        className="app-btn app-btn-primary"
                        onClick={() => navigate("/users")}
                    >
                        Вернуться к пользователям
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-4 py-lg-5">
            <div className="page-head mb-4">
                <div>
                    <span className="hero-badge">Анкета</span>
                    <h1 className="page-title mt-3 mb-1">{user.name}</h1>
                    <p className="page-subtitle mb-0">{user.profession?.name}</p>
                </div>
                <button
                    className="app-btn app-btn-secondary"
                    onClick={() => navigate("/users")}
                >
                    <i className="bi bi-arrow-left"></i>
                    Все пользователи
                </button>
            </div>

            <div className="row g-4 align-items-start">
                <div className="col-lg-4">
                    <div className="d-grid gap-4">
                        <UserCard user={user} />
                        <QualitiesCard data={user.qualities} />
                        <MeetingsCard value={user.completedMeetings} />
                    </div>
                </div>
                <div className="col-lg-8">
                    <Comments />
                </div>
            </div>
        </div>
    );
};

export default UserPage;
