import { deletePost, deletePostComment, getComments } from '../api';
import { ROLE, ERROR } from '../constants';
import { sessions } from '../sessions';

export const removePost = async (hash, postId) => {
	const accessRoles = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: ERROR.ACCESS_DENIED,
			res: null,
		};
	}

	await deletePost(postId);

	const comments = await getComments(postId);

	await Promise.all(comments.map(({ id: commentId }) => deletePostComment(commentId)));

	return {
		error: null,
		res: true,
	};
};
