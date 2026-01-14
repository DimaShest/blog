import { getPostComments, getPosts } from '../api';

export const fetchPosts = async (paginationNumber) => {
	const posts = await getPosts(paginationNumber);

	const comments = await Promise.all(
		posts.map(({ id: postId }) => getPostComments(postId)),
	);

	for (let i = 0; i < posts.length; i++) {
		posts[i].commentsCount = comments[i].length;
	}

	return {
		error: null,
		res: posts,
	};
};
