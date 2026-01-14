import { getPostComments, getPosts } from '../api';

const PAGE_POSTS_COUNT = 9;

export const fetchPosts = async (paginationNumber) => {
	const posts = await getPosts();

	const postStartIndex = (paginationNumber - 1) * PAGE_POSTS_COUNT;
	const paginationPagesTolalNumber = Math.ceil(posts.length / PAGE_POSTS_COUNT);

	const postsCurrentPage = posts.slice(
		postStartIndex,
		postStartIndex + PAGE_POSTS_COUNT,
	);

	const comments = await Promise.all(
		postsCurrentPage.map(({ id: postId }) => getPostComments(postId)),
	);

	for (let i = 0; i < postsCurrentPage.length; i++) {
		postsCurrentPage[i].commentsCount = comments[i].length;
	}

	return {
		error: null,
		res: { postsList: postsCurrentPage, paginationPagesTolalNumber },
	};
};
