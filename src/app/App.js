import React, { useEffect, useMemo, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Users from "./layouts/users";
import Login from "./layouts/login";
import Main from "./layouts/main";
import NavBar from "./components/ui/navBar";
import UserPage from "./components/page/userPage";
import EditUserPage from "./components/page/editUserPage";
import ThemeContext from "./context/theme";

function App() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "light";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prevState) =>
            prevState === "light" ? "dark" : "light"
        );
    };

    const themeValue = useMemo(
        () => ({ theme, toggleTheme }),
        [theme]
    );

    return (
        <ThemeContext.Provider value={themeValue}>
            <div className="app-shell">
                <NavBar />
                <main className="app-content">
                    <Routes>
                        <Route path="/users/:userId" element={<UserPage />} />
                        <Route
                            path="/users/:userId/edit"
                            element={<EditUserPage />}
                        />
                        <Route path="/users" element={<Users />} />
                        <Route path="/login/:type?" element={<Login />} />
                        <Route path="/" element={<Main />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </ThemeContext.Provider>
    );
}

export default App;
