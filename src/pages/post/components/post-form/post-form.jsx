import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { savePostAsync } from '../../../../actions';
import { Icon, Input } from '../../../../components';
import { useServerRequest } from '../../../../hooks';
import { SpecialPanel } from '../special-panel/special-panel';
import { sanitizeContent } from './utils';
import { PROP_TYPE } from '../../../../constants';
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

	useEffect(() => {
		if (imageUrl || title) {
			imageUrlRef.current.value = imageUrl;
			titleRef.current.value = title;
		} else {
			imageUrlRef.current.value = '';
			titleRef.current.value = '';
		}
	});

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
		).then(({ id: postId }) => navigate(`/post/${postId}`));
	};

	return (
		<div className={className}>
			<Input placeholder="Url изображения..." ref={imageUrlRef} />
			<Input placeholder="Заголовок..." ref={titleRef} />
			<SpecialPanel
				id={id}
				publishedAt={publishedAt}
				editIcon={<Icon id="fa-floppy-o" onClick={onSavePost} />}
				margin="15px 0 20px 0"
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
		min-height: 80px;
		border: solid 1px #000;
	}
`;

PostForm.propTypes = {
	post: PROP_TYPE.POST.isRequired,
};
