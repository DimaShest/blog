import { updateUserRole } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const setUserRole = async (hash, userId, userRole) => {
	const accessRoles = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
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
