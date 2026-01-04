import { getPostComments, getUserLogin } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const fetchPostComments = async (hash, postId) => {
	const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR, ROLE.READER];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: 'Для просмотра комментариев необходимо авторизоваться',
			res: null,
		};
	}

	const comments = await getPostComments(postId);

	comments.map((comment) => {
		comment.author = getUserLogin(comment.authorId);
	});

	if (!comments) {
		return {
			error: 'Такой статьи не существует',
			res: null,
		};
	}

	return {
		error: null,
		res: comments,
	};
};
