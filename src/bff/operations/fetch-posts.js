import { getComments, getPosts } from '../api';
import { getCommentsCount } from '../utils';

export const fetchPosts = async (searchPhrase, page, limit) => {
	const { posts, link } = await getPosts(searchPhrase, page, limit);
	const comments = await getComments();

	const postsWithCommentsCount = posts.map((post) => ({
		...post,
		commentsCount: getCommentsCount(comments, post.id),
	}));

	return {
		error: null,
		res: { posts: postsWithCommentsCount, link },
	};
};
