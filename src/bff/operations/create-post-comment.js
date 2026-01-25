import { addPostComment } from '../api';
import { ROLE, ERROR } from '../constants';
import { sessions } from '../sessions';
import { generateDate } from '../utils';
import { fetchPost } from './fetch-post';

export const createPostComment = async (hash, postComment) => {
	const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR, ROLE.READER];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: ERROR.ACCESS_DENIED,
			res: null,
		};
	}

	postComment.publishedAt = generateDate();
	await addPostComment(postComment);

	const postResponse = await fetchPost(postComment.postId);

	return postResponse;
};
