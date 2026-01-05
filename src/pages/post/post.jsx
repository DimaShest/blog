import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useMatch, useParams } from 'react-router-dom';
import { loadPostAsync, RESET_POST } from '../../actions';
import { useServerRequest } from '../../hooks';
import { Comments, PostContent, PostForm } from './components';
import styled from 'styled-components';

const PostContainer = ({ className }) => {
	const serverRequest = useServerRequest();
	const params = useParams();
	const dispatch = useDispatch();
	const isCreating = useMatch('post');
	const isEditing = useMatch('post/:id/edit');
	const post = useSelector(({ post }) => post);

	const newPost = { id: null, title: null, imageUrl: null, content: null };

	useEffect(() => {
		if (isCreating) {
			return;
		}
		dispatch(loadPostAsync(serverRequest, params.id));
	}, [dispatch, serverRequest, params.id, isEditing, isCreating]);

	return (
		<div className={className}>
			{isEditing ? (
				<PostForm post={post} />
			) : isCreating ? (
				<PostForm post={newPost} />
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
