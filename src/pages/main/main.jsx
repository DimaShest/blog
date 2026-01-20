/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loadPostsAsync } from '../../actions';
import { Pagination, PostCard, Search } from './components';
import { useServerRequest } from '../../hooks';
import { debounce, getLastPageFromLink } from './utils';
import styled from 'styled-components';

const PAGINATION_LIMIT = 9;

const MainContainer = ({ className }) => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const serverRequest = useServerRequest();
	const posts = useSelector(({ posts }) => posts);

	const [page, setPage] = useState(1);
	const [lastPage, setLastPage] = useState(1);
	const [searchPhrase, setSearchPhrase] = useState('');
	const [shouldSearch, setShouldSearch] = useState(false);

	useEffect(() => {
		dispatch(
			loadPostsAsync(serverRequest, searchPhrase, page, PAGINATION_LIMIT),
		).then((link) => {
			if (link) setLastPage(getLastPageFromLink(link));
			else setLastPage(1);
		});
	}, [dispatch, serverRequest, page, shouldSearch]);

	const onShouldSearch = () => {
		setShouldSearch((shouldSearch) => !shouldSearch);
		setPage(1);
	};

	const startDelayedSearch = useMemo(() => debounce(onShouldSearch, 1000), []);

	const onSearch = ({ target }) => {
		setSearchPhrase(target.value);
		startDelayedSearch(target.value);
	};

	return (
		<div className={className}>
			<Search searchPhrase={searchPhrase} onChange={onSearch} />
			{!posts.length ? (
				<h3>Статьи не найдены</h3>
			) : (
				<div className="posts-list">
					{posts.map(({ id, ...post }) => (
						<PostCard
							key={id}
							onClick={() => navigate(`/post/${id}`)}
							{...post}
						/>
					))}
				</div>
			)}

			<Pagination
				paginationPagesTolalNumber={1}
				page={page}
				lastPage={lastPage}
				setPage={setPage}
			/>
		</div>
	);
};

export const Main = styled(MainContainer)`
	padding: 30px;
	width: 100%;

	& h3 {
		display: flex;
		justify-content: center;
	}

	& .posts-list {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 34px;
		margin-bottom: 80px;
	}
`;
