import PropTypes from 'prop-types';
import styled from 'styled-components';

const IconContainer = ({ className, id, ...props }) => {
	delete props.inactive;

	return (
		<div className={className} {...props}>
			<i className={`fa ${id}`}></i>
		</div>
	);
};

export const Icon = styled(IconContainer)`
	font-size: ${({ size = '22px' }) => size};
	margin: ${({ margin = '0' }) => margin};
	color: ${({ disabled }) => (disabled ? '#ccc' : '#000')};

	&:hover {
		cursor: ${({ inactive }) => (inactive ? 'default' : 'pointer')};
		color: ${({ disabled, inactive }) =>
			inactive ? '#000' : disabled ? '#ccc' : '#4d4a4aff'};
	}
`;

Icon.propTypes = {
	id: PropTypes.string.isRequired,
	inactive: PropTypes.bool,
};
