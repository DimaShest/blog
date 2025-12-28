import styled from 'styled-components';
import { H2 } from '../h2/h2';

export const Content = ({ children, error }) => (
	<>
		{error ? (
			<>
				<H2>Ошибка</H2>
				<ErrorMessage>{error}</ErrorMessage>
			</>
		) : (
			children
		)}
	</>
);

export const ErrorMessage = styled.div`
	margin: 0 auto;
`;
