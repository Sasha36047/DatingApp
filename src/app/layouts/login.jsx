import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import LoginForm from "../components/ui/loginForm";
import RegisterForm from "../components/ui/registerForm";

const Login = () => {
    const { type } = useParams();
    const [formType, setFormType] = useState(
        type === "register" ? "register" : "login"
    );

    const content = useMemo(() => {
        if (formType === "register") {
            return {
                eyebrow: "Создай профиль",
                title: "Регистрация",
                description:
                    "Заполни форму, чтобы создать анкету и начать знакомиться с новыми людьми.",
                altText: "Уже есть аккаунт?",
                actionText: "Войти"
            };
        }

        return {
            eyebrow: "С возвращением",
            title: "Вход",
            description:
                "Войди в аккаунт, чтобы смотреть анкеты, редактировать профиль и продолжать общение.",
            altText: "Ещё нет аккаунта?",
            actionText: "Зарегистрироваться"
        };
    }, [formType]);

    const toggleFormType = () => {
        setFormType((prevState) =>
            prevState === "register" ? "login" : "register"
        );
    };

    return (
        <div className="container py-4 py-lg-5">
            <div className="auth-layout">
                <div className="auth-showcase">
                    <h1>{content.title}</h1>
                    <p className="auth-description">{content.description}</p>
                    <div className="auth-showcase__cards">
                        <div className="auth-showcase__mini-card">
                            <span>Регистрация</span>
                            <strong>Пара минут до старта</strong>
                        </div>
                        <div className="auth-showcase__mini-card">
                            <span>Знакомства</span>
                            <strong>Начни искать свою пару</strong>
                        </div>
                    </div>
                </div>

                <div className="app-surface auth-card">
                    <span className="form-eyebrow">{content.eyebrow}</span>
                    <h2 className="form-title">{content.title}</h2>
                    {formType === "register" ? <RegisterForm /> : <LoginForm />}
                    <p className="auth-switch-text mb-0 mt-4">
                        {content.altText}
                        <button
                            type="button"
                            className="auth-switch-button"
                            onClick={toggleFormType}
                        >
                            {content.actionText}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
