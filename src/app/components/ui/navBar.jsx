import React from "react";
import { Link, NavLink } from "react-router-dom";
import useTheme from "../../hooks/useTheme";

const NavBar = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="app-navbar-wrap">
            <nav className="container app-navbar">
                <Link className="brand-mark" to="/">
                    <span className="brand-mark__badge">
                        <i className="bi bi-heart-fill"></i>
                    </span>
                    <span className="brand-mark__title">Dating App</span>
                </Link>

                <div className="app-navbar__links">
                    <NavLink
                        className={({ isActive }) =>
                            `app-nav-link ${isActive ? "active" : ""}`
                        }
                        to="/"
                    >
                        Главная
                    </NavLink>
                    <NavLink
                        className={({ isActive }) =>
                            `app-nav-link ${isActive ? "active" : ""}`
                        }
                        to="/users"
                    >
                        Анкеты
                    </NavLink>
                    <NavLink
                        className={({ isActive }) =>
                            `app-nav-link ${isActive ? "active" : ""}`
                        }
                        to="/login"
                    >
                        Войти
                    </NavLink>
                </div>

                <button
                    type="button"
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label="Переключить тему"
                >
                    <i
                        className={`bi ${
                            theme === "light"
                                ? "bi-moon-stars"
                                : "bi-brightness-high"
                        }`}
                    ></i>
                    <span>{theme === "light" ? "Dark" : "Light"}</span>
                </button>
            </nav>
        </header>
    );
};

export default NavBar;
