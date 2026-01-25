import { getPost, getComments, getUsers } from '../api';

export const fetchPost = async (postId) => {
	let post;

	try {
		post = await getPost(postId);
	} catch (err) {
		console.log('err', err);
		return { error: err, res: null };
	}

	const comments = await getComments(postId);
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
