import { transformComment } from '../transformers';

export const getComments = (postId) => {
	const params = postId ? `?post_id=${postId}` : ``;

	return fetch(`http://localhost:3005/comments${params}`)
		.then((loadedComments) => loadedComments.json())
		.then((loadedComments) => {
			return (
				loadedComments &&
				loadedComments.map((comment) => transformComment(comment))
			);
		});
};
