import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import styled from 'styled-components';

const InputContainer = forwardRef(({ className, ...props }, ref) => (
	<input className={className} {...props} ref={ref} />
));

export const Input = styled(InputContainer)`
	margin: 0 0 10px 0;
	width: ${({ width = '100%' }) => width};
	height: 40px;
	padding: ${({ padding }) => (padding ? padding : '10px')};
	font-size: 18px;
`;

Input.propTypes = {
	width: PropTypes.string,
};
