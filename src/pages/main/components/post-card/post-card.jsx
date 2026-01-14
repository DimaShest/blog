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
			<div className="post-info">
				<h4>{title}</h4>
				<div className="row-space-between">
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
	width: 280px;
	border: 2px solid #000;
	box-sizing: content-box;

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
		justify-content: space-between;
	}

	& .row-space-between {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	& .column-space-between {
	}
`;
