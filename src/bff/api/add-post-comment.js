export const addPostComment = (postComment) =>
	fetch('http://localhost:3005/comments', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			post_id: postComment.postId,
			author_id: postComment.authorId,
			published_at: postComment.publishedAt,
			content: postComment.content,
		}),
	});
