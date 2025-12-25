import { Outlet, Route, Routes } from 'react-router-dom';
import { Footer, Header } from './components';
import styled from 'styled-components';
import { Authorization } from './pages';

const Content = styled.div`
	margin: 120px 0 0 0;
	padding: 10px;
	height: 100%;
`;

const AppColumn = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 1000px;
	background-color: #fff;
	min-height: 100vh;
	margin: 0 auto;
`;

export const Blog = () => {
	return (
		<AppColumn>
			<Header />
			<Content>
				{/* <Outlet /> */}
				<Routes>
					<Route path="/" element={<div>Главная</div>} />
					<Route path="/login" element={<Authorization />} />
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
