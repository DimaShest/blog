import {
	authorize,
	fetchRoles,
	fetchUsers,
	logout,
	register,
	removeUser,
	setUserRole,
} from './options';

export const server = {
	authorize,
	register,
	logout,
	fetchUsers,
	fetchRoles,
	setUserRole,
	removeUser,
};
