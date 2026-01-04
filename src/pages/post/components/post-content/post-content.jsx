import { H2, Icon } from '../../../../components';
import styled from 'styled-components';
import { useSelector } from 'react-redux';

const PostContentContainer = ({ className }) => {
	const post = useSelector(({ post }) => post);

	return (
		<div className={className}>
			<img src={post.imageUrl} alt={post.title} />
			<H2>{post.title}</H2>
			<div className="published-at">
				<Icon id="fa-calendar-o" margin="0 10px 0 0" />
				<div>{post.publishedAt}</div>
			</div>
			<div className="control-panel">
				<Icon id="fa-trash-o" margin="0 0 0 10px" />
				<Icon id="fa-pencil-square-o" />
			</div>
			<div className="post-content">{post.content}</div>
		</div>
	);
};

export const PostContent = styled(PostContentContainer)`
	& img {
		float: left;
		margin: 0 20px 5px 0;
	}

	& .published-at {
		display: flex;
		align-items: center;
		font-size: 18px;
	}

	& .control-panel {
		display: flex;
		flex-direction: row-reverse;
		margin: -20px 0 10px 0;
	}

	& .post-content {
		white-space: break-spaces;
	}
`;
