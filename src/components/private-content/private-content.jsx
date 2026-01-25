import { useSelector } from 'react-redux';
import { Error } from '../error/error';
import { ERROR } from '../../constants';
import { checkAccess } from '../../utils';

export const PrivateContent = ({ access, serverError = null, children }) => {
	const userRole = useSelector(({ user }) => user.roleId);

	const accessError = checkAccess(access, userRole) ? null : ERROR.ACCESS_DENIED;
	const error = serverError || accessError;

	return error ? <Error error={error} /> : children;
};
