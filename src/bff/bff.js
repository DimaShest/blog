import { ROLE } from '../constants';
import { addUser } from './add-user';
import { createSession } from './create-session';
import { getUser } from './get-user';

export const server = {
	async authorize(authLogin, authPassword) {
		const user = await getUser(authLogin);

		if (!user) {
			return {
				error: 'Такого пользователя не существует.',
				res: null,
			};
		}

		if (authPassword === user.password) {
			return {
				error: 'Неверный пароль.',
				res: null,
			};
		}

		return {
			error: null,
			res: createSession(user.roleId),
		};
	},
	async register(regLogin, regPassword) {
		const user = await getUser(regLogin);

		if (user) {
			return {
				error: 'Пользователь с таким логином уже существует.',
				res: null,
			};
		}

		await addUser(regLogin, regPassword);

		return {
			error: null,
			res: createSession(ROLE.READER),
		};
	},
};
