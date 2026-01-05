import { deletePost, deletePostComment, getPostComments } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const removePost = async (hash, postId) => {
	const accessRoles = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: 'У вас нет доступа.',
			res: null,
		};
	}

	await deletePost(postId);

	const comments = await getPostComments(postId);

	await Promise.all(comments.map(({ id: commentId }) => deletePostComment(commentId)));

	return {
		error: null,
		res: true,
	};
};
