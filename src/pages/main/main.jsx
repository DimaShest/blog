import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loadPostsAsync } from '../../actions';
import { PostCard } from './components';
import { useServerRequest } from '../../hooks';
import styled from 'styled-components';

const MainContainer = ({ className }) => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const serverRequest = useServerRequest();
	const posts = useSelector(({ posts }) => posts);
	const paginationNumber = 1;

	useEffect(() => {
		dispatch(loadPostsAsync(serverRequest, paginationNumber));
	}, [dispatch, serverRequest, paginationNumber]);

	return (
		<div className={className}>
			<div className="posts-list">
				{posts.map(({ id, ...post }) => (
					<PostCard
						key={id}
						onClick={() => navigate(`/post/${id}`)}
						{...post}
					/>
				))}
			</div>
		</div>
	);
};

export const Main = styled(MainContainer)`
	padding: 30px;

	& .posts-list {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 30px;
	}
`;
