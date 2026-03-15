import React from "react";
import { Link } from "react-router-dom";

const stats = [
    { value: "100+", label: "Анкет" },
    { value: "5 мин", label: "Быстрая регистрация" },
    { value: "24/7", label: "Новые знакомства" }
];

const features = [
    {
        icon: "bi bi-heart",
        title: "Быстрая регистрация",
        text: "Создай профиль всего за минуту и начни знакомиться."
    },
    {
        icon: "bi bi-people",
        title: "Реальные анкеты",
        text: "Находи людей с похожими интересами и ценностями."
    },
    {
        icon: "bi bi-chat-dots",
        title: "Начни общение",
        text: "Оставляй комментарии и знакомься с новыми людьми."
    }
];

const Main = () => {
    return (
        <div className="container py-4 py-lg-5">
            <section className="hero-panel mb-4 mb-lg-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-7">
                        <h1 className="hero-title mt-3">
                            Найди свою вторую половинку
                        </h1>

                        <p className="hero-text">
                            Быстрая регистрация, реальные профили и удобный
                            поиск. Начни знакомиться уже сегодня и открой новую
                            историю общения.
                        </p>

                        <div className="d-flex flex-wrap gap-3 mt-4">
                            <Link
                                to="/users"
                                className="app-btn app-btn-primary"
                            >
                                Смотреть анкеты
                            </Link>

                            <Link
                                to="/login/register"
                                className="app-btn app-btn-secondary"
                            >
                                Начать знакомство
                            </Link>
                        </div>
                    </div>

                    <div className="col-lg-5">
                        <div className="hero-preview-card">
                            <div className="hero-preview-card__top"></div>

                            <div className="hero-preview-stat-grid">
                                {stats.map((item) => (
                                    <div
                                        className="hero-preview-stat"
                                        key={item.label}
                                    >
                                        <strong>{item.value}</strong>
                                        <span>{item.label}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="hero-preview-features mt-4">
                                <div className="hero-mini-feature">
                                    <i className="bi bi-heart"></i>
                                    <span>Быстрая регистрация</span>
                                </div>

                                <div className="hero-mini-feature">
                                    <i className="bi bi-people"></i>
                                    <span>Реальные анкеты</span>
                                </div>

                                <div className="hero-mini-feature">
                                    <i className="bi bi-chat-dots"></i>
                                    <span>Начни общение</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="row g-4">
                {features.map((feature) => (
                    <div className="col-md-4" key={feature.title}>
                        <div className="info-card h-100">
                            <div className="info-card__icon">
                                <i className={feature.icon}></i>
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.text}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Main;
