import { setPosts } from './set-posts';

export const loadPostsAsync = (serverRequest, searchTitle, page, limit) => (dispatch) =>
	serverRequest('fetchPosts', searchTitle, page, limit).then(({ res }) => {
		if (res.posts) dispatch(setPosts(res.posts));

		return res.link;
	});
