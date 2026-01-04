import { setPost } from './set-post';

export const removeCommentAsync = (serverRequest, commentId, postId) => (dispatch) => {
	serverRequest('removePostComment', commentId, postId).then(({ res: post }) => {
		dispatch(setPost(post));
	});
};
