import styled from 'styled-components';

const ButtonContainer = ({ className, children, ...props }) => (
	<button className={className} {...props}>
		{children}
	</button>
);

export const Button = styled(ButtonContainer)`
	height: 32px;
	width: ${({ width = '100%' }) => width};
	font-size: 18px;

	&:hover {
		cursor: pointer;
	}
`;
