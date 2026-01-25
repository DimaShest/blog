import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useMatch, useParams } from 'react-router-dom';
import { loadPostAsync } from '../../actions';
import { useServerRequest } from '../../hooks';
import { Comments, PostContent, PostForm } from './components';
import styled from 'styled-components';
import { Error, PrivateContent } from '../../components';
import { ROLE } from '../../constants';

const PostContainer = ({ className }) => {
	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	const serverRequest = useServerRequest();
	const params = useParams();
	const dispatch = useDispatch();
	const isCreating = !!useMatch('post');
	const isEditing = !!useMatch('post/:id/edit');
	const post = useSelector(({ post }) => post);

	const newPost = { id: null, title: null, imageUrl: null, content: null };

	useEffect(() => {
		if (isCreating) {
			setIsLoading(false);
			return;
		}

		dispatch(loadPostAsync(serverRequest, params.id)).then((error) => {
			setError(error);
			setIsLoading(false);
		});
	}, [dispatch, serverRequest, params.id, isEditing, isCreating]);

	if (isLoading) return null;
	if (error) return <Error error={error} />;

	const propPost = isCreating ? newPost : post;

	return isEditing || isCreating ? (
		<PrivateContent access={[ROLE.ADMIN]} serverError={error}>
			<div className={className}>
				<PostForm post={propPost} />
			</div>
		</PrivateContent>
	) : (
		<div className={className}>
			<PostContent post={post} />
			<Comments comments={post.comments} />
		</div>
	);
};

export const Post = styled(PostContainer)`
	margin: 40px 80px;
`;
