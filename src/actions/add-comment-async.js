import { setPost } from './set-post';

export const addCommentAsync = (serverRequest, newComment) => (dispatch) => {
	serverRequest('createPostComment', newComment).then(({ res: post }) => {
		dispatch(setPost(post));
	});
};
