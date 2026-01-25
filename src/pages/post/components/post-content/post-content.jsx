import { useNavigate } from 'react-router-dom';
import { H2, Icon } from '../../../../components';
import { SpecialPanel } from '../special-panel/special-panel';
import { PROP_TYPE } from '../../../../constants';
import styled from 'styled-components';

const PostContentContainer = ({
	className,
	post: { id, title, imageUrl, publishedAt, content },
}) => {
	const navigate = useNavigate();

	const onEditPost = () => {
		navigate(`/post/${id}/edit`);
	};

	return (
		<div className={className}>
			<img src={imageUrl} alt={title} />
			<H2>{title}</H2>
			<SpecialPanel
				id={id}
				publishedAt={publishedAt}
				editIcon={<Icon id="fa-pencil-square-o" onClick={onEditPost} />}
				margin="-20px 0 20px 0"
			/>
			<div className="post-content">{content}</div>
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

PostContent.propTypes = {
	post: PROP_TYPE.POST.isRequired,
};
