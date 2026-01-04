import { generateDate } from '../utils';
import { ROLE } from '../../constants';
import { transformUser } from '../transformers';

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
		.then((addedUser) => transformUser(addedUser));
