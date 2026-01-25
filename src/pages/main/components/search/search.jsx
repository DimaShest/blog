import styled from 'styled-components';
import { Icon, Input } from '../../../../components';
import PropTypes from 'prop-types';

const SearchContainer = ({ className, searchPhrase, onChange }) => {
	return (
		<div className={className}>
			<Input
				width="300px"
				placeholder="Поиск по заголовкам... "
				padding="10px 40px 10px 10px"
				value={searchPhrase}
				onChange={onChange}
			/>

			<div className="search-icon">
				<Icon id="fa-search" inactive={true} />
			</div>
		</div>
	);
};

export const Search = styled(SearchContainer)`
	display: flex;
	justify-content: center;
	margin-bottom: 30px;

	& .search-icon {
		position: relative;
		margin: 3px 0 0 -30px;
		z-index: 1;
	}
`;

Search.propTypes = {
	searchPhrase: PropTypes.string.isRequired,
	onChange: PropTypes.func.isRequired,
};
