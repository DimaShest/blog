import styled from 'styled-components';
import { ControlPanel, Logo } from './components';

const Description = styled.div`
	font-style: italic;
	font-weight: 400;
	font-size: 18px;
	line-height: 22px;
`;

const HeaderContainer = ({ className }) => (
	<div className={className}>
		<Logo />
		<Description>
			Веб-технологии
			<br />
			Написание кода
			<br />
			Разбор ошибок
		</Description>
		<ControlPanel />
	</div>
);

export const Header = styled(HeaderContainer)`
	height: 120px;
	padding: 20px 40px;
	box-shadow: 0 -2px 20px #000;
	position: fixed;
	width: 1000px;
	top: 0px;
	background-color: #fff;
	display: flex;
	justify-content: space-between;
	align-items: center;
	z-index: 10;
`;
