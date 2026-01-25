import { setPost } from './set-post';

export const loadPostAsync = (serverRequest, postId) => (dispatch) =>
	serverRequest('fetchPost', postId).then(({ error, res: post }) => {
		dispatch(setPost(post));
		return error;
	});
