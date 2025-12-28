import { deleteUser } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const removeUser = async (session, userId) => {
	const accessRoles = [ROLE.ADMIN];

	if (!sessions.access(session, accessRoles)) {
		return {
			error: 'У вас нет доступа.',
			res: null,
		};
	}

	await deleteUser(userId);

	return {
		error: null,
		res: true,
	};
};
