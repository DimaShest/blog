export const transformComment = (dbComments) => ({
	id: dbComments.id,
	postId: dbComments.post_id,
	authorId: dbComments.author_id,
	content: dbComments.content,
	publishedAt: dbComments.published_at,
});
