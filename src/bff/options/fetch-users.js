import { getUsers } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const fetchUsers = async (session) => {
	const accessRoles = [ROLE.ADMIN];

	if (!sessions.access(session, accessRoles)) {
		return {
			error: 'У вас нет доступа.',
			res: null,
		};
	}

	const users = await getUsers();

	return {
		error: null,
		res: users,
	};
};
