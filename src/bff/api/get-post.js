import { transformPost } from '../transformers';

export const getPost = (postId) =>
	fetch(`http://localhost:3005/posts?id=${postId}`)
		.then((loadedPost) => loadedPost.json())
		.then(([loadedPost]) => loadedPost && transformPost(loadedPost));
