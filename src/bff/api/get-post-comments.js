import { transformComment } from '../transformers';

export const getPostComments = (postId) =>
	fetch(`http://localhost:3005/comments?post_id=${postId}`)
		.then((loadedComments) => loadedComments.json())
		.then((loadedComments) => {
			return (
				loadedComments &&
				loadedComments.map((comment) => transformComment(comment))
			);
		});
