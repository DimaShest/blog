import { getRoles } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const fetchRoles = async (session) => {
	const accessRoles = [ROLE.ADMIN];

	if (!sessions.access(session, accessRoles)) {
		return {
			error: 'У вас нет доступа.',
			res: null,
		};
	}

	const roles = await getRoles();

	return {
		error: null,
		res: roles,
	};
};
