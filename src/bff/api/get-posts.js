import { transformPosts } from '../transformers';

export const getPosts = (searchPhrase, page, limit) => {
	const searchParam = searchPhrase === '' ? `` : `&title_like=${searchPhrase}`;

	return fetch(
		`http://localhost:3005/posts?_page=${page}&_limit=${limit}${searchParam}`,
	)
		.then((loadedPosts) =>
			Promise.all([loadedPosts.json(), loadedPosts.headers.get('Link')]),
		)
		.then(([loadedPosts, link]) => {
			return {
				posts: loadedPosts && transformPosts(loadedPosts),
				link,
			};
		});
};
