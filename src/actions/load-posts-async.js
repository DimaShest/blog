import { setPosts } from './set-posts';

export const loadPostsAsync = (serverRequest, paginationNumber) => (dispatch) => {
	serverRequest('fetchPosts', paginationNumber).then((loadedPosts) => {
		dispatch(setPosts(loadedPosts.res));
	});
};
