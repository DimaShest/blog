import { useDispatch, useSelector } from 'react-redux';
import { CLOSE_MODAL, openModal, removeCommentAsync } from '../../../../../../actions';
import { Icon } from '../../../../../../components';
import { ROLE } from '../../../../../../constants';
import { useServerRequest } from '../../../../../../hooks';
import { checkAccess } from '../../../../../../utils';
import styled from 'styled-components';
import PropTypes from 'prop-types';

const CommentContainer = ({
	className,
	postId,
	id,
	author,
	publishedAt,
	content,
	session,
}) => {
	const dispatch = useDispatch();
	const serverRequest = useServerRequest();
	const userRole = useSelector(({ user }) => user.roleId);
	const isAdminOrModerator = checkAccess([ROLE.ADMIN, ROLE.MODERATOR], userRole);

	const onRemoveComment = () => {
		dispatch(
			openModal({
				text: 'Удалить комментарий?',
				onConfirm: () => {
					dispatch(removeCommentAsync(serverRequest, id, postId));
					dispatch(CLOSE_MODAL);
				},
				onCancel: () => {
					dispatch(CLOSE_MODAL);
				},
			}),
		);
	};

	return (
		<div className={className}>
			<div className="comment-info">
				<div className="author">
					<div className="flex-row">
						<Icon inactive={true} id="fa-user-circle-o" margin="0 5px 0 0" />
						{author}
					</div>
					<div className="flex-row">
						<Icon inactive={true} id="fa-calendar-o" margin="0 5px 0 0" />
						<div>{publishedAt}</div>
					</div>
				</div>
				<div>{content}</div>
			</div>
			{session && isAdminOrModerator && (
				<Icon id="fa-trash-o" margin="0 0 0 5px" onClick={onRemoveComment} />
			)}
		</div>
	);
};

export const Comment = styled(CommentContainer)`
	display: grid;
	grid-template-columns: 1fr 25px;

	& .comment-info {
		border: 1px solid #000;
		margin: 0 0 10px 0;
		width: 500px;
		padding: 3px 5px;
	}

	& .author {
		display: flex;
		justify-content: space-between;
		margin-bottom: 3px;
	}

	& .flex-row {
		display: flex;
		align-items: center;
	}
`;

Comment.propTypes = {
	postId: PropTypes.string.isRequired,
	id: PropTypes.number.isRequired,
	author: PropTypes.string.isRequired,
	publishedAt: PropTypes.string.isRequired,
	content: PropTypes.string.isRequired,
	session: PropTypes.oneOf([PropTypes.string, PropTypes.exact(null)]).isRequired,
};
