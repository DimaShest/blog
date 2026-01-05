import { ACTION_TYPE } from '../actions';

const initialPostState = {
	id: null,
	title: null,
	imageUrl: null,
	content: null,
	publishedAt: null,
	comments: [],
};

export const postReducer = (state = initialPostState, { type, payload }) => {
	switch (type) {
		case ACTION_TYPE.SET_POST:
			return { ...state, ...payload };
		case ACTION_TYPE.RESET_POST: {
			return initialPostState;
		}
		default:
			return state;
	}
};
