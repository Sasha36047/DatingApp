const comments = [
    {
        _id: "1",
        userId: "67rdca3eeb7f6fgeed471825",
        pageId: "67rdca3eeb7f6fgeed471815",
        content: "Отличный доктор!",
        created_at: Date.now().toString()
    },
    {
        _id: "2",
        userId: "67rdca3eeb7f6fgeed471830",
        pageId: "67rdca3eeb7f6fgeed471815",
        content: "Спасибо за помощь!",
        created_at: (Date.now() - 86400000).toString()
    },
    {
        _id: "3",
        userId: "67rdca3eeb7f6fgeed471825",
        pageId: "67rdca3eeb7f6fgeed471821",
        content: "Люблю ваши фильмы!",
        created_at: Date.now().toString()
    },
    {
        _id: "4",
        userId: "67rdca3eeb7f6fgeed471815",
        pageId: "67rdca3eeb7f6fgeed471821",
        content: "Вы лучший актер!",
        created_at: (Date.now() - 172800000).toString()
    },
    {
        _id: "5",
        userId: "67rdca3eeb7f6fgeed471830",
        pageId: "67rdca3eeb7f6fgeed471825",
        content: "Гениальный инженер!",
        created_at: Date.now().toString()
    }
];

localStorage.setItem("comments", JSON.stringify(comments));

const fetchAll = () =>
    new Promise((resolve) => {
        window.setTimeout(function () {
            const currentComments =
                JSON.parse(localStorage.getItem("comments")) || [];
            resolve(currentComments);
        }, 200);
    });

const fetchCommentsForUser = (userId) =>
    new Promise((resolve) => {
        window.setTimeout(function () {
            const currentComments =
                JSON.parse(localStorage.getItem("comments")) || [];
            resolve(currentComments.filter((c) => c.pageId === userId));
        }, 200);
    });

const add = (data) =>
    new Promise((resolve) => {
        window.setTimeout(function () {
            const currentComments =
                JSON.parse(localStorage.getItem("comments")) || [];
            const newComment = {
                ...data,
                created_at: Date.now(),
                _id: Math.random().toString(36).substr(2, 9)
            };
            currentComments.push(newComment);
            localStorage.setItem("comments", JSON.stringify(currentComments));
            resolve(newComment);
        }, 200);
    });

const remove = (id) =>
    new Promise((resolve) => {
        window.setTimeout(function () {
            const currentComments =
                JSON.parse(localStorage.getItem("comments")) || [];
            const newComments = currentComments.filter((x) => x._id !== id);
            localStorage.setItem("comments", JSON.stringify(newComments));
            resolve(id);
        }, 200);
    });

export default {
    fetchAll,
    fetchCommentsForUser,
    add,
    remove
};
