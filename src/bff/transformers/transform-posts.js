export const transformPosts = (posts) =>
	posts.map((post) => ({
		id: post.id,
		title: post.title,
		imageUrl: post.image_url,
		publishedAt: post.published_at,
	}));
