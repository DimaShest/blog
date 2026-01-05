import { generateDate } from '../utils';
import { transformPost } from '../transformers';

export const addPost = ({ title, imageUrl, content }) =>
	fetch('http://localhost:3005/posts', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json;charset=utf-8' },
		body: JSON.stringify({
			title,
			image_url: imageUrl,
			published_at: generateDate(),
			content,
		}),
	})
		.then((addedPost) => addedPost.json())
		.then((addedPost) => transformPost(addedPost));
