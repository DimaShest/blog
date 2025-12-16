import { Outlet, Route, Routes } from 'react-router-dom';
import styled from 'styled-components';

const Header = () => <div>Шапка</div>;
const Footer = () => <div>Футер</div>;

export const Blog = () => {
	const Content = styled.div`
		margin: 120px 0;
		padding: 10px;
	`;
	const H2 = styled.h2`
		text-align: center;
	`;

	return (
		<>
			<Header />
			<Content>
				{/* <Outlet /> */}
				<H2>Контент страницы</H2>
				<Routes>
					<Route path="/" element={<div>Главная</div>} />
					<Route path="/login" element={<div>Авторизация</div>} />
					<Route path="/register" element={<div>Регистрация</div>} />
					<Route path="/users" element={<div>Пользователи</div>} />
					<Route path="/post" element={<div>Новая статья</div>} />
					<Route path="/post/:post_id" element={<div>Статья</div>} />
					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Content>
			<Footer />
		</>
	);
};
