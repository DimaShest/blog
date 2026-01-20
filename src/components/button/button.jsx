import styled from 'styled-components';

const ButtonContainer = ({ className, children, ...props }) => {
	delete props.inactive;

	return (
		<button className={className} {...props}>
			{children}
		</button>
	);
};

export const Button = styled(ButtonContainer)`
	height: 32px;
	width: ${({ width = '100%' }) => width};
	min-width: 100px;
	font-size: 18px;
	font-weight: ${({ inactive }) => (inactive ? '600' : 'none')};
	background: ${({ inactive }) => (inactive ? '#faf3f3' : 'default')};

	&:hover {
		cursor: ${({ inactive }) => (inactive ? 'default' : 'pointer')};
	}

	&:disabled {
		cursor: default;
	}
`;
