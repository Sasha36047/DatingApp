import React, { useEffect, useMemo, useState } from "react";
import _ from "lodash";
import { Link } from "react-router-dom";
import api from "../../../api";
import { paginate } from "../../../utils/paginate";
import GroupList from "../../common/groupList";
import Pagination from "../../common/pagination";
import SearchStatus from "../../ui/searchStatus";
import BookMark from "../../common/bookmark";
import Qualities from "../../ui/qualities";

const pageSize = 6;

const UsersListPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [professions, setProfession] = useState();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedProf, setSelectedProf] = useState();
    const [sortBy, setSortBy] = useState({ path: "name", order: "asc" });
    const [users, setUsers] = useState();

    useEffect(() => {
        let cancelled = false;
        api.users.fetchAll().then((data) => {
            if (!cancelled) setUsers(data);
        });
        api.professions.fetchAll().then((data) => {
            if (!cancelled) setProfession(data);
        });
        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [selectedProf, searchQuery]);

    const handleDelete = (userId) => {
        setUsers((prevState) =>
            prevState.filter((user) => user._id !== userId)
        );
    };

    const handleToggleBookMark = (id) => {
        setUsers((prevState) =>
            prevState.map((user) =>
                user._id === id ? { ...user, bookmark: !user.bookmark } : user
            )
        );
    };

    const handleProfessionSelect = (item) => {
        if (searchQuery) setSearchQuery("");
        setSelectedProf(item);
    };

    const handleSearchQuery = ({ target }) => {
        setSelectedProf(undefined);
        setSearchQuery(target.value);
    };

    const clearFilter = () => {
        setSelectedProf(undefined);
        setSearchQuery("");
    };

    const filteredUsers = useMemo(() => {
        if (!users) return [];

        if (searchQuery) {
            return users.filter((user) =>
                user.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (selectedProf) {
            return users.filter(
                (user) =>
                    JSON.stringify(user.profession) ===
                    JSON.stringify(selectedProf)
            );
        }

        return users;
    }, [users, searchQuery, selectedProf]);

    const sortedUsers = useMemo(
        () => _.orderBy(filteredUsers, [sortBy.path], [sortBy.order]),
        [filteredUsers, sortBy]
    );

    const usersCrop = paginate(sortedUsers, currentPage, pageSize);

    if (!users || !professions) {
        return (
            <div className="container py-5 text-center">
                <div
                    className="spinner-border text-primary"
                    role="status"
                ></div>
            </div>
        );
    }

    return (
        <div className="container py-4 py-lg-5">
            <div className="page-head mb-4">
                <div>
                    <span className="hero-badge">Анкеты</span>
                    <h1 className="page-title mt-3">Лента анкет</h1>
                    <SearchStatus length={filteredUsers.length} />
                </div>
                <div className="page-head__actions">
                    <div className="search-input-wrap">
                        <i className="bi bi-search"></i>
                        <input
                            type="text"
                            name="searchQuery"
                            placeholder="Поиск по имени"
                            onChange={handleSearchQuery}
                            value={searchQuery}
                            className="app-search-input"
                        />
                    </div>
                    <select
                        className="app-select-inline"
                        value={`${sortBy.path}:${sortBy.order}`}
                        onChange={(e) => {
                            const [path, order] = e.target.value.split(":");
                            setSortBy({ path, order });
                        }}
                    >
                        <option value="name:asc">Имя A–Я</option>
                        <option value="name:desc">Имя Я–A</option>
                        <option value="rate:desc">Рейтинг по убыванию</option>
                        <option value="completedMeetings:desc">
                            Больше встреч
                        </option>
                    </select>
                </div>
            </div>

            <div className="directory-layout">
                <aside className="app-surface directory-sidebar">
                    <div className="sidebar-header">
                        <h3 className="sidebar-title mb-0">Профессии</h3>
                        <button
                            type="button"
                            className="app-btn app-btn-secondary app-btn-sm"
                            onClick={clearFilter}
                        >
                            Сбросить
                        </button>
                    </div>
                    <GroupList
                        selectedItem={selectedProf}
                        items={professions}
                        onItemSelect={handleProfessionSelect}
                    />
                </aside>

                <section>
                    <div className="users-grid">
                        {usersCrop.map((user) => {
                            const avatarSeed =
                                user._id ||
                                user.name.replace(/\s+/g, "").toLowerCase();

                            return (
                                <article className="user-tile" key={user._id}>
                                    <div className="user-tile__top">
                                        <img
                                            src={`https://api.dicebear.com/7.x/notionists/svg?seed=${avatarSeed}`}
                                            alt={user.name}
                                            className="user-tile__avatar"
                                        />
                                        <BookMark
                                            status={user.bookmark}
                                            onClick={() =>
                                                handleToggleBookMark(user._id)
                                            }
                                        />
                                    </div>
                                    <div className="user-tile__body">
                                        <div>
                                            <h3>{user.name}</h3>
                                            <p>{user.profession?.name}</p>
                                        </div>
                                        <div className="user-tile__meta">
                                            <span>
                                                <i className="bi bi-star-fill"></i>
                                                {user.rate}
                                            </span>
                                            <span>
                                                <i className="bi bi-briefcase-fill"></i>
                                                {user.completedMeetings} встреч
                                            </span>
                                        </div>
                                        <div className="qualities-row">
                                            <Qualities
                                                qualities={user.qualities}
                                            />
                                        </div>
                                    </div>
                                    <div className="user-tile__actions">
                                        <Link
                                            to={`/users/${user._id}`}
                                            className="app-btn app-btn-primary"
                                        >
                                            Открыть профиль
                                        </Link>
                                        <button
                                            type="button"
                                            className="app-btn app-btn-ghost"
                                            onClick={() =>
                                                handleDelete(user._id)
                                            }
                                        >
                                            Удалить
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <div className="d-flex justify-content-center mt-4">
                        <Pagination
                            itemsCount={filteredUsers.length}
                            pageSize={pageSize}
                            currentPage={currentPage}
                            onPageChange={setCurrentPage}
                        />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default UsersListPage;
