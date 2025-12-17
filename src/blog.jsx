import { Outlet, Route, Routes } from 'react-router-dom';
import { Header } from './components';
import styled from 'styled-components';

const Footer = () => <div>Футер</div>;

const Content = styled.div`
	margin: 120px 0;
	padding: 10px;
	// height: 100%;
	min-height: 2000px;
`;
const H2 = styled.h2`
	text-align: center;
`;

const AppColumn = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 1000px;
	background-color: #fff;
	min-height: 100%;
	margin: 0 auto;
`;

export const Blog = () => {
	return (
		<AppColumn>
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
		</AppColumn>
	);
};
