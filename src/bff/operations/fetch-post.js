import { getPost, getPostComments, getUsers } from '../api';

export const fetchPost = async (postId) => {
	const post = await getPost(postId);
	const comments = await getPostComments(postId);
	const users = await getUsers();

	let commentsWithAuthors = [];
	if (comments) {
		commentsWithAuthors = comments.map((comment) => {
			const user = users.find((user) => user.id === comment.authorId);

			delete comment.authorId;

			return { ...comment, author: user?.login };
		});
	}

	return {
		error: null,
		res: { ...post, comments: commentsWithAuthors },
	};
};
