import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useServerRequest } from '../../../../hooks';
import { Icon } from '../../../../components';
import { addCommentAsync } from '../../../../actions';
import { Comment } from './components';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import { PROP_TYPE } from '../../../../constants';

const CommentsContainer = ({ className, comments }) => {
	const [newCommentContent, setNewCommentContent] = useState('');
	const serverRequest = useServerRequest();
	const dispatch = useDispatch();

	const userId = useSelector(({ user }) => user.id);
	const postId = useSelector(({ post }) => post.id);
	const session = useSelector(({ user }) => user.session);

	const onAddNewComment = () => {
		const newComment = { postId, authorId: userId, content: newCommentContent };

		dispatch(addCommentAsync(serverRequest, newComment));
		setNewCommentContent('');
	};

	return (
		<div className={className}>
			{session && (
				<div className="new-comment">
					<textarea
						value={newCommentContent}
						onChange={({ target }) => setNewCommentContent(target.value)}
						placeholder="Комментарий..."
					></textarea>

					<Icon
						id="fa-paper-plane-o"
						margin="0 0 0 5px"
						onClick={onAddNewComment}
					/>
				</div>
			)}

			<div className="comments-list">
				{comments.map(({ id: commentId, author, publishedAt, content }) => (
					<Comment
						key={commentId}
						id={commentId}
						postId={postId}
						author={author}
						publishedAt={publishedAt}
						content={content}
						session={session}
					/>
				))}
			</div>
		</div>
	);
};

export const Comments = styled(CommentsContainer)`
	margin: 20px auto;
	display: flex;
	flex-direction: column;
	align-items: center;

	& i {
		width: 22px;
	}

	& .new-comment {
		display: flex;
		grid-template-columns: 1fr 25px;
	}

	& textarea {
		width: 500px;
		min-height: 100px;
		margin-bottom: 10px;
		font-size: 16px;
		padding: 5px;
		resize: vertical;
	}

	& .comments-list {
		display: flex;
		flex-direction: column;
	}
`;

Comments.propTypes = {
	comments: PropTypes.arrayOf(PROP_TYPE.COMMENT),
};
