import { updateUserRole } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const setUserRole = async (session, userId, userRole) => {
	const accessRoles = [ROLE.ADMIN];

	if (!sessions.access(session, accessRoles)) {
		return {
			error: 'У вас нет доступа.',
			res: null,
		};
	}

	await updateUserRole(userId, userRole);

	return {
		error: null,
		res: true,
	};
};
