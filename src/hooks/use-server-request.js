import { useSelector } from 'react-redux';
import { server } from '../bff';
import { useCallback } from 'react';

export const useServerRequest = () => {
	const session = useSelector(({ user }) => user.session);

	return useCallback(
		(option, ...params) => {
			const request = ['authorize', 'register', 'fetchPost', 'fetchPosts'].includes(
				option,
			)
				? params
				: [session, ...params];

			return server[option](...request);
		},
		[session],
	);
};
