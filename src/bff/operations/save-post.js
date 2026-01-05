import { addPost, updatePost } from '../api';
import { ROLE } from '../constants';
import { sessions } from '../sessions';

export const savePost = async (hash, newPost) => {
	const accessRoles = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: 'У вас нет доступа.',
			res: null,
		};
	}
	let savedPost;
	if (newPost.id === null) savedPost = await addPost(newPost);
	else savedPost = await updatePost(newPost);

	return {
		error: null,
		res: savedPost,
	};
};
