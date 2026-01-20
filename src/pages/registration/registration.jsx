import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { server } from '../../bff';
import { AuthFormError, Button, H2, Input } from '../../components';
import { useResetForm } from '../../hooks';
import { ROLE } from '../../constants';
import { setUser } from '../../actions';
import { regFormSheme } from './reg-form-sheme';
import styled from 'styled-components';

const RegistrationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: { login: '', password: '', passcheck: '' },
		resolver: yupResolver(regFormSheme),
	});

	const [serverError, setServerError] = useState(null);
	const dispatch = useDispatch();
	const roleId = useSelector(({ user }) => user.roleId);

	const onSubmit = ({ login, password }) => {
		server.register(login, password).then(({ error, res: userData }) => {
			if (error) {
				setServerError(`Ошибка сервера: ${error}`);
			}

			dispatch(setUser(userData));
			sessionStorage.setItem('userData', JSON.stringify(userData));
		});
	};

	useResetForm(reset);

	const formError =
		errors.login?.message || errors.password?.message || errors.passcheck?.message;
	const errorMessage = serverError || formError;

	if (roleId !== ROLE.GUEST) return <Navigate to="/" />;

	return (
		<div className={className}>
			<form onSubmit={handleSubmit(onSubmit)}>
				<H2>Регистрация</H2>
				<Input
					type="text"
					placeholder="Логин..."
					autoComplete="on"
					{...register('login', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholder="Пароль..."
					autoComplete="on"
					{...register('password', { onChange: () => setServerError(null) })}
				/>
				<Input
					type="password"
					placeholder="Повтор пароля..."
					autoComplete="on"
					{...register('passcheck', { onChange: () => setServerError(null) })}
				/>
				<Button type="submit" disabled={formError}>
					Зарегистрироваться
				</Button>
				{errorMessage && <AuthFormError>{errorMessage}</AuthFormError>}
			</form>
		</div>
	);
};

export const Registration = styled(RegistrationContainer)`
	display: flex;
	flex-direction: column;
	align-items: center;

	& > form {
		display: flex;
		flex-direction: column;
		width: 260px;
	}
`;
