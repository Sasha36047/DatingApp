import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { validator } from "../../../utils/validator";
import api from "../../../api";
import TextField from "../../common/form/textfField";
import SelectField from "../../common/form/selectField";
import RadioField from "../../common/form/radioField";
import MultiSelectField from "../../common/form/multiSelectField";
import BackHistoryButton from "../../common/backButton";

const EditUserPage = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState({
        name: "",
        email: "",
        profession: "",
        sex: "male",
        qualities: []
    });
    const [professions, setProfession] = useState([]);
    const [qualities, setQualities] = useState([]);
    const [errors, setErrors] = useState({});

    const getProfessionById = (id) => {
        const profession = professions.find((prof) => prof.value === id);
        return profession ? { _id: profession.value, name: profession.label } : null;
    };

    const getQualities = (elements) => {
        if (!elements || !qualities.length) return [];

        return elements.reduce((acc, elem) => {
            const quality = qualities.find((q) => q.value === elem.value);
            if (quality) {
                acc.push({
                    _id: quality.value,
                    name: quality.label,
                    color: quality.color
                });
            }
            return acc;
        }, []);
    };

    const transformData = (items) => {
        return items?.map((qual) => ({ label: qual.name, value: qual._id })) || [];
    };

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const [userData, professionsData, qualitiesData] = await Promise.all([
                    api.users.getById(userId),
                    api.professions.fetchAll(),
                    api.qualities.fetchAll()
                ]);

                const { profession, qualities: userQualities, ...restUser } = userData;

                setData((prevState) => ({
                    ...prevState,
                    ...restUser,
                    qualities: transformData(userQualities),
                    profession: profession?._id || ""
                }));

                setProfession(
                    Object.values(professionsData).map((prof) => ({
                        label: prof.name,
                        value: prof._id
                    }))
                );

                setQualities(
                    Object.values(qualitiesData).map((qual) => ({
                        value: qual._id,
                        label: qual.name,
                        color: qual.color
                    }))
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [userId]);

    const validatorConfig = {
        email: {
            isRequired: { message: "Электронная почта обязательна для заполнения" },
            isEmail: { message: "Email введен некорректно" }
        },
        name: {
            isRequired: { message: "Введите ваше имя" }
        }
    };

    useEffect(() => {
        validate();
    }, [data]);

    const handleChange = (target) => {
        setData((prevState) => ({
            ...prevState,
            [target.name]: target.value
        }));
    };

    const validate = () => {
        const validationErrors = validator(data, validatorConfig);
        setErrors(validationErrors);
        return Object.keys(validationErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const { profession, qualities: selectedQualities } = data;
        const updatedUser = await api.users.update(userId, {
            ...data,
            profession: getProfessionById(profession),
            qualities: getQualities(selectedQualities)
        });
        navigate(`/users/${updatedUser._id}`);
    };

    const isValid = Object.keys(errors).length === 0;

    return (
        <div className="container py-4 py-lg-5">
            <div className="page-head mb-4">
                <div>
                    <span className="hero-badge">Настройки</span>
                    <h1 className="page-title mt-3">Редактирование профиля</h1>
                </div>
                <BackHistoryButton />
            </div>

            <div className="editor-shell">
                <div className="editor-shell__intro app-surface">
                    <h2>Обнови свою анкету</h2>
                    <p>
                        Измени имя, почту, профессию и качества, чтобы анкета лучше отражала тебя.
                    </p>
                </div>
                <div className="app-surface editor-form-card">
                    {!isLoading && professions.length > 0 ? (
                        <form onSubmit={handleSubmit} noValidate>
                            <TextField
                                label="Имя"
                                name="name"
                                value={data.name}
                                onChange={handleChange}
                                error={errors.name}
                            />
                            <TextField
                                label="Электронная почта"
                                name="email"
                                value={data.email}
                                onChange={handleChange}
                                error={errors.email}
                            />
                            <SelectField
                                label="Профессия"
                                defaultOption="Выбери профессию"
                                options={professions}
                                name="profession"
                                onChange={handleChange}
                                value={data.profession}
                                error={errors.profession}
                            />
                            <RadioField
                                options={[
                                    { name: "Мужчина", value: "male" },
                                    { name: "Женщина", value: "female" },
                                    { name: "Другое", value: "other" }
                                ]}
                                value={data.sex}
                                name="sex"
                                onChange={handleChange}
                                label="Пол"
                            />
                            <MultiSelectField
                                defaultValue={data.qualities}
                                options={qualities}
                                onChange={handleChange}
                                name="qualities"
                                label="Качества"
                            />
                            <button
                                type="submit"
                                disabled={!isValid}
                                className="app-btn app-btn-primary w-100"
                            >
                                Сохранить изменения
                            </button>
                        </form>
                    ) : (
                        <div className="text-center p-4">
                            <div className="spinner-border text-primary" role="status"></div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EditUserPage;
