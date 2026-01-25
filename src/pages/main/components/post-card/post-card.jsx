import PropTypes from 'prop-types';
import { Icon } from '../../../../components';
import styled from 'styled-components';

const PostCardContainer = ({
	className,
	onClick,
	title,
	imageUrl,
	publishedAt,
	commentsCount,
}) => {
	return (
		<div className={className} onClick={onClick}>
			<img src={imageUrl} alt="alt" />
			<div className="post-info clearfix">
				<h4>{title}</h4>
				<div className="date-and-comment-container">
					<div className="row-space-between">
						<Icon inactive={true} id="fa-calendar-o" margin="0 5px 0 0" />
						{publishedAt}
					</div>
					<div className="row-space-between">
						<Icon inactive={true} id="fa-comment-o" margin="0 5px 0 0" />
						{commentsCount}
					</div>
				</div>
			</div>
		</div>
	);
};

export const PostCard = styled(PostCardContainer)`
	position: relative;
	width: 284px;
	border: 2px solid #000;
	padding-bottom: 25px;

	:hover {
		cursor: pointer;
	}

	& img {
		border-bottom: 2px solid #000;
	}

	& .post-info {
		padding: 0 10px 10px 10px;
		display: flex;
		flex-direction: column;
	}

	& .date-and-comment-container {
		position: absolute;
		bottom: 5px;
		padding-top: 150px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: calc(100% - 20px);
	}

	& .row-space-between {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
`;

PostCard.propTypes = {
	onClick: PropTypes.func.isRequired,
	title: PropTypes.string.isRequired,
	imageUrl: PropTypes.string.isRequired,
	publishedAt: PropTypes.string.isRequired,
	commentsCount: PropTypes.number.isRequired,
};
