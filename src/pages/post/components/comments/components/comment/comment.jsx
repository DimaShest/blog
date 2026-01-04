import { Icon } from '../../../../../../components';
import styled from 'styled-components';

const CommentContainer = ({ className, author, publishedAt, content }) => {
	return (
		<div className={className}>
			<div className="comment-info">
				<div className="author">
					<div className="flex-row">
						<Icon id="fa-user-circle-o" margin="0 5px 0 0" />
						{author}
					</div>
					<div className="flex-row">
						<Icon id="fa-calendar-o" margin="0 5px 0 0" />
						<div>{publishedAt}</div>
					</div>
				</div>
				<div>{content}</div>
			</div>
			<Icon id="fa-trash-o" margin="0 0 0 5px" />
		</div>
	);
};

export const Comment = styled(CommentContainer)`
	display: flex;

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
