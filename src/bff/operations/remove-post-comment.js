import { deletePostComment } from '../api';
import { ROLE, ERROR } from '../constants';
import { sessions } from '../sessions';
import { fetchPost } from './fetch-post';

export const removePostComment = async (hash, commentId, postId) => {
	const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: ERROR.ACCESS_DENIED,
			res: null,
		};
	}

	await deletePostComment(commentId);

	const postResponse = await fetchPost(postId);

	return postResponse;
};
