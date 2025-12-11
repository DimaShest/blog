import { ROLE } from '../constants';
import { addComment } from './session';

export const createSession = (roleId) => {
	const session = {
		logout() {
			Object.keys(session).forEach((key) => {
				delete session[key];
			});
		},
	};

	switch (roleId) {
		case ROLE.ADMIN: {
			session.addComment = addComment();
			break;
		}
		case ROLE.MANAGER: {
			session.addComment = addComment();
			break;
		}
		case ROLE.READER: {
			session.addComment = addComment();
			break;
		}
		default:
		// ничего не делать
	}

	return session;
};
