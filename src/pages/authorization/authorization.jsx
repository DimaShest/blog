import { useEffect, useState } from 'react';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { server } from '../../bff';
import { Button, H2, Input } from '../../components';
import { ROLE } from '../../constants';
import { selectUserRole } from '../../selectors';
import { setUser } from '../../actions';
import styled from 'styled-components';

const authFormSheme = yup.object().shape({
	login: yup
		.string()
		.required('Не заполненo поле «Логин»')
		.matches(/^\w+$/, 'Неверно заполнен логин. Допускаются только буквы и цифры.')
		.min(3, 'Неверно заполнен логин. Минимум 3 символа.')
		.max(15, 'Неверно заполнен логин. Максимум 15 символов.'),
	password: yup
		.string()
		.required('Не заполнено поле «Пароль»')
		.matches(
			/^[a-zA-Z0-9#%]+$/,
			'Неверно заполнен пароль. Допускаются только буквы, цифры и знаки # %.',
		)
		.min(6, 'Неверно заполнен пароль. Минимум 6 символов.')
		.max(30, 'Неверно заполнен пароль. Максимум 30 символов.'),
});

const StyledLink = styled(Link)`
	margin: 20px auto;
	text-decoration: underline;
`;

const ErrorMessage = styled.div`
	background-color: rgba(243, 147, 147, 1);
	padding: 10px;
	margin-top: 10px;
`;

const AuthorizationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: { login: '', password: '' },
		resolver: yupResolver(authFormSheme),
	});

	const [serverError, setServerError] = useState(null);
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const store = useStore();

	useEffect(() => {
		let currentWasLogout = store.getState().app.wasLogout;

		return store.subscribe(() => {
			let previousWasLogout = currentWasLogout;
			currentWasLogout = store.getState().app.wasLogout;

			if (previousWasLogout !== currentWasLogout) reset();
		});
	}, [reset, store]);

	const onSubmit = ({ login, password }) => {
		server.authorize(login, password).then(({ error, res }) => {
			if (error) setServerError(`Ошибка сервера: ${error}`);

			if (res) dispatch(setUser(res));
		});
	};

	const formError = errors.login?.message || errors.password?.message;
	const errorMessage = serverError || formError;

	if (roleId !== ROLE.GUEST) return <Navigate to="/" />;

	return (
		<div className={className}>
			<form onSubmit={handleSubmit(onSubmit)}>
				<H2>Авторизация</H2>
				<Input
					type="text"
					placeholder="Логин..."
					{...register('login', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholder="Пароль..."
					{...register('password', { onChange: () => setServerError(null) })}
				/>
				<Button type="submit" disabled={formError}>
					Авторизоваться
				</Button>
				{errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
				<StyledLink to="/register">Регистрация</StyledLink>
			</form>
		</div>
	);
};

export const Authorization = styled(AuthorizationContainer)`
	display: flex;
	flex-direction: column;
	align-items: center;

	& > form {
		display: flex;
		flex-direction: column;
		width: 260px;
	}
`;
