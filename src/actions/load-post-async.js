import { setPost } from './set-post';

export const loadPostAsync = (serverRequest, postId) => (dispatch) => {
	serverRequest('fetchPost', postId).then(({ res: post }) => dispatch(setPost(post)));
};
