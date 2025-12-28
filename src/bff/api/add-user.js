import { generateDate } from '../utils/generate-date';
import { ROLE } from '../../constants';

export const addUser = (login, password) =>
	fetch('http://localhost:3005/users', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json;charset=utf-8' },
		body: JSON.stringify({
			login,
			password,
			registered_at: generateDate(),
			role_id: ROLE.READER,
		}),
	})
		.then((addedUser) => addedUser.json())
		.then((addedUser) => {
			return {
				id: addedUser.id,
				login: addedUser.login,
				registeredAt: addedUser.registered_at,
				roleId: addedUser.role_id,
			};
		});
