import styled from 'styled-components';
import { Icon } from '../../../../components';

const SpecialPanelContainer = ({ className, publishedAt, editIcon }) => {
	return (
		<div className={className}>
			<div className="published-at">
				<Icon id="fa-calendar-o" margin="0 10px 0 0" />
				<div>{publishedAt}</div>
			</div>
			<div className="control-panel">
				<Icon id="fa-trash-o" margin="0 0 0 10px" />
				{editIcon}
			</div>
		</div>
	);
};

export const SpecialPanel = styled(SpecialPanelContainer)`
	& .published-at {
		display: flex;
		align-items: center;
		font-size: 18px;
		margin: ${({ margin }) => margin};
	}

	& .control-panel {
		display: flex;
		flex-direction: row-reverse;
		margin: -20px 0 10px 0;
	}
`;
