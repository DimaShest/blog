import PropTypes from 'prop-types';
import { Button } from '../../../../components';
import styled from 'styled-components';

const PaginationContainer = ({ className, page, lastPage, setPage }) => {
	if (!lastPage || lastPage < 2) {
		return false;
	}

	return (
		<div className={className}>
			<Button onClick={() => setPage(1)} disabled={page === 1}>
				В начало
			</Button>
			<Button onClick={() => setPage(page - 1)} disabled={page === 1}>
				Предыдущая
			</Button>
			<Button inactive={true}>Страница: {page}</Button>
			<Button onClick={() => setPage(page + 1)} disabled={page === lastPage}>
				Следующая
			</Button>
			<Button onClick={() => setPage(lastPage)} disabled={page === lastPage}>
				В конец
			</Button>
		</div>
	);
};

export const Pagination = styled(PaginationContainer)`
	display: grid;
	grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
	width: calc(100% - 80px);
	gap: 5px;
	position: absolute;
	bottom: 160px;
`;

Pagination.propTypes = {
	page: PropTypes.number.isRequired,
	lastPage: PropTypes.number.isRequired,
	setPage: PropTypes.func.isRequired,
};
