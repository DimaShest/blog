import styled from 'styled-components';
import { Comments, PostContent } from './components';
import { useServerRequest } from '../../hooks';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { loadPostAsync } from '../../actions';
import { useDispatch } from 'react-redux';

const PostContainer = ({ className }) => {
	const serverRequest = useServerRequest();
	const params = useParams();
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(loadPostAsync(serverRequest, params.id));
	}, [dispatch, serverRequest, params.id]);

	return (
		<div className={className}>
			<PostContent />
			<Comments />
		</div>
	);
};

export const Post = styled(PostContainer)`
	margin: 40px 80px;
`;
