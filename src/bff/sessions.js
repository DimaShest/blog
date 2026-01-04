import { addSession, deleteSession, getSession } from './api';

export const sessions = {
	async create(user) {
		const hash = Math.random().toFixed(50);

		await addSession(hash, user);

		return hash;
	},
	async remove(hash) {
		const session = await getSession(hash);

		await deleteSession(session.id);
	},
	async access(hash, accessRoles) {
		if (hash === null) {
			return false;
		}

		const session = await getSession(hash);

		return session.user && accessRoles.includes(session.user.roleId);
	},
};
