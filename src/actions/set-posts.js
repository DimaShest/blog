import { ACTION_TYPE } from './action-type';

export const setPosts = (posts) => ({
	type: ACTION_TYPE.SET_POSTS,
	payload: posts,
});
