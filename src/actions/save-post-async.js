import { setPost } from './set-post';

export const savePostAsync = (serverRequest, newPost) => (dispatch) =>
	serverRequest('savePost', newPost).then((savedPost) => {
		dispatch(setPost(savedPost.res));

		return savedPost.res;
	});
