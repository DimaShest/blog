import { ACTION_TYPE } from '../actions';

const initialPostsState = [];

export const postsReducer = (state = initialPostsState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_POSTS: {
			return action.payload;
		}
		case ACTION_TYPE.RESET_POSTS: {
			return initialPostsState;
		}
		default:
			return state;
	}
};
