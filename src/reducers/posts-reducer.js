import { ACTION_TYPE } from '../actions';

const initialPostsState = {
	postsList: [],
	paginationPagesTolalNumber: null,
};

export const postsReducer = (state = initialPostsState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_POSTS: {
			return action.payload;
		}
		default:
			return state;
	}
};
