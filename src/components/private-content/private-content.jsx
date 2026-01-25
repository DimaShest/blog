import { useSelector } from 'react-redux';
import { Error } from '../error/error';
import { ERROR, PROP_TYPE, ROLE } from '../../constants';
import { checkAccess } from '../../utils';
import PropTypes from 'prop-types';

export const PrivateContent = ({ access, serverError = null, children }) => {
	const userRole = useSelector(({ user }) => user.roleId);

	const accessError = checkAccess(access, userRole) ? null : ERROR.ACCESS_DENIED;
	const error = serverError || accessError;

	return error ? <Error error={error} /> : children;
};

PrivateContent.propTypes = {
	children: PropTypes.node.isRequired,
	access: PropTypes.arrayOf(PROP_TYPE.ROLE_ID).isRequired,
	serverError: PROP_TYPE.ERROR,
};
