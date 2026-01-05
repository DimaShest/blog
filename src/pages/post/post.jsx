import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useMatch, useParams } from 'react-router-dom';
import { useServerRequest } from '../../hooks';
import { Comments, PostContent, PostForm } from './components';
import { loadPostAsync } from '../../actions';
import styled from 'styled-components';

const PostContainer = ({ className }) => {
	const serverRequest = useServerRequest();
	const params = useParams();
	const dispatch = useDispatch();
	const isEditing = useMatch('post/:id/edit');

	const post = useSelector(({ post }) => post);

	useEffect(() => {
		console.log('loadPost');
		dispatch(loadPostAsync(serverRequest, params.id));
	}, [dispatch, serverRequest, params.id, isEditing]);

	return (
		<div className={className}>
			{isEditing ? (
				<PostForm post={post} />
			) : (
				<>
					<PostContent post={post} />
					<Comments comments={post.comments} />
				</>
			)}
		</div>
	);
};

export const Post = styled(PostContainer)`
	margin: 40px 80px;
`;
