import { useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { savePostAsync } from '../../../../actions';
import { Icon, Input } from '../../../../components';
import { useServerRequest } from '../../../../hooks';
import { SpecialPanel } from '../special-panel/special-panel';
import { sanitizeContent } from './utils';
import styled from 'styled-components';

const PostFormContainer = ({
	className,
	post: { id, title, imageUrl, publishedAt, content },
}) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const serverRequest = useServerRequest();

	const imageUrlRef = useRef(null);
	const titleRef = useRef(null);
	const contentRef = useRef(null);

	const onSavePost = () => {
		const newTitle = titleRef.current.value;
		const newImageUrl = imageUrlRef.current.value;
		const newContent = sanitizeContent(contentRef.current.innerHTML);

		dispatch(
			savePostAsync(serverRequest, {
				id,
				title: newTitle,
				imageUrl: newImageUrl,
				content: newContent,
			}),
		).then(() => navigate(`/post/${id}`));
	};

	return (
		<div className={className}>
			<Input
				defaultValue={imageUrl}
				placeholder="Url изображения..."
				ref={imageUrlRef}
			/>
			<Input defaultValue={title} placeholder="Заголовок..." ref={titleRef} />
			<SpecialPanel
				id={id}
				publishedAt={publishedAt}
				editIcon={<Icon id="fa-floppy-o" onClick={onSavePost} />}
				margin="10px 0 0 0"
			/>
			<div
				ref={contentRef}
				className="post-content"
				contentEditable={true}
				suppressContentEditableWarning={true}
			>
				{content}
			</div>
		</div>
	);
};

export const PostForm = styled(PostFormContainer)`
	& img {
		float: left;
		margin: 0 20px 5px 0;
	}

	& .post-content {
		white-space: break-spaces;
	}
`;
