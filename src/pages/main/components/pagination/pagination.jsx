import { Button } from '../../../../components';
import styled from 'styled-components';

const PaginationContainer = ({
	className,
	paginationNumber,
	paginationPagesTolalNumber,
	setPaginationNumber,
}) => {
	if (paginationPagesTolalNumber === 1) {
		return false;
	}

	return (
		<div className={className}>
			<Button
				onClick={() => setPaginationNumber(1)}
				disabled={paginationNumber === 1}
			>
				В начало
			</Button>
			<Button
				onClick={() => setPaginationNumber(paginationNumber - 1)}
				disabled={paginationNumber === 1}
			>
				Предыдущая
			</Button>
			<Button inactive={true}>Страница: {paginationNumber}</Button>
			<Button
				onClick={() => setPaginationNumber(paginationNumber + 1)}
				disabled={paginationNumber === paginationPagesTolalNumber}
			>
				Следующая
			</Button>
			<Button
				onClick={() => setPaginationNumber(paginationPagesTolalNumber)}
				disabled={paginationNumber === paginationPagesTolalNumber}
			>
				В конец
			</Button>
		</div>
	);
};

export const Pagination = styled(PaginationContainer)`
	display: grid;
	grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
	gap: 5px;
`;
