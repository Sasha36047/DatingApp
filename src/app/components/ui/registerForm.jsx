import React, { useEffect, useState } from "react";
import { validator } from "../../utils/validator";
import TextField from "../common/form/textfField";
import api from "../../api";
import SelectField from "../common/form/selectField";
import RadioField from "../common/form/radioField";
import MultiSelectField from "../common/form/multiSelectField";
import CheckBoxField from "../common/form/checkBoxField";

const RegisterForm = () => {
    const [data, setData] = useState({
        email: "",
        password: "",
        profession: "",
        sex: "male",
        qualities: [],
        licence: false
    });
    const [qualities, setQualities] = useState([]);
    const [errors, setErrors] = useState({});
    const [professionsList, setProfessionsList] = useState([]);

    useEffect(() => {
        api.professions.fetchAll().then((items) => {
            setProfessionsList(
                Object.keys(items).map((key) => ({
                    value: items[key]._id,
                    label: items[key].name
                }))
            );
        });

        api.qualities.fetchAll().then((items) => {
            setQualities(
                Object.keys(items).map((key) => ({
                    value: items[key]._id,
                    label: items[key].name,
                    color: items[key].color
                }))
            );
        });
    }, []);

    const handleChange = ({ name, value }) => {
        setData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const validatorConfig = {
        email: {
            isRequired: { message: "Электронная почта обязательна для заполнения" },
            isEmail: { message: "Электронная почта введена некорректно" }
        },
        password: {
            isRequired: { message: "Пароль обязателен для заполнения" },
            isCapitalSymbol: {
                message: "Пароль должен содержать хотя бы одну заглавную букву"
            },
            isContainDigit: {
                message: "Пароль должен содержать хотя бы одно число"
            },
            min: {
                message: "Пароль должен состоять минимум из 8 символов",
                value: 8
            }
        },
        profession: {
            isRequired: { message: "Обязательно выберите вашу профессию" }
        },
        licence: {
            isRequired: {
                message: "Подтверди лицензионное соглашение, чтобы продолжить"
            }
        }
    };

    useEffect(() => {
        validate();
    }, [data]);

    const validate = () => {
        const validationErrors = validator(data, validatorConfig);
        setErrors(validationErrors);
        return Object.keys(validationErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        console.log("Register data:", data);
    };

    const isValid = Object.keys(errors).length === 0;

    return (
        <form onSubmit={handleSubmit}>
            <TextField
                label="Электронная почта"
                name="email"
                value={data.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="Введите email"
            />
            <TextField
                label="Пароль"
                type="password"
                name="password"
                value={data.password}
                onChange={handleChange}
                error={errors.password}
                placeholder="Введите пароль"
            />
            <SelectField
                label="Профессия"
                name="profession"
                options={professionsList}
                defaultOption="Выберите профессию"
                error={errors.profession}
                value={data.profession}
                onChange={handleChange}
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
                options={qualities}
                onChange={handleChange}
                defaultValue={data.qualities}
                name="qualities"
                label="Качества"
            />
            <CheckBoxField
                value={data.licence}
                onChange={handleChange}
                name="licence"
                error={errors.licence}
            >
                Согласен с <a href="#!">условиями сервиса</a>
            </CheckBoxField>
            <button type="submit" disabled={!isValid} className="app-btn app-btn-primary w-100">
                Зарегистрироваться
            </button>
        </form>
    );
};

export default RegisterForm;
