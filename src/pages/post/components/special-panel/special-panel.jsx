import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { CLOSE_MODAL, openModal, removePostAsync } from '../../../../actions';
import { Icon } from '../../../../components';
import { useServerRequest } from '../../../../hooks';
import { ROLE } from '../../../../constants';
import { checkAccess } from '../../../../utils';
import styled from 'styled-components';

const SpecialPanelContainer = ({ className, id, publishedAt, editIcon }) => {
	const dispatch = useDispatch();
	const serverRequest = useServerRequest();
	const navigate = useNavigate();
	const userRole = useSelector(({ user }) => user.roleId);

	const onRemovePost = (postId) => {
		dispatch(
			openModal({
				text: 'Удалить статью?',
				onConfirm: () => {
					dispatch(removePostAsync(serverRequest, postId)).then(() => {
						navigate('/');
					});
					dispatch(CLOSE_MODAL);
				},
				onCancel: () => {
					dispatch(CLOSE_MODAL);
				},
			}),
		);
	};

	const isAdmin = checkAccess([ROLE.ADMIN], userRole);

	return (
		<div className={className}>
			<div className="published-at">
				{publishedAt && (
					<Icon inactive={true} id="fa-calendar-o" margin="0 10px 0 0" />
				)}
				<div>{publishedAt}</div>
			</div>

			{isAdmin && (
				<div className="control-panel">
					{publishedAt && (
						<Icon
							id="fa-trash-o"
							margin="0 0 0 10px"
							onClick={() => onRemovePost(id)}
						/>
					)}
					{editIcon}
				</div>
			)}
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
		margin: -40px 0 10px 0;
	}
`;

SpecialPanel.propTypes = {
	id: PropTypes.string.isRequired,
	publishedAt: PropTypes.string.isRequired,
	editIcon: PropTypes.node.isRequired,
};
