import { setPost } from './set-post';

export const savePostAsync = (serverRequest, newPost) => (dispatch) =>
	serverRequest('savePost', newPost).then((updatedPost) =>
		dispatch(setPost(updatedPost.res)),
	);
