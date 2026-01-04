import { useSelector } from 'react-redux';
import { Button } from '../button/button';
import styled from 'styled-components';

const ModalContainer = ({ className }) => {
	const { text, onConfirm, onCancel, isOpen } = useSelector(({ app }) => app.modal);

	if (!isOpen) {
		return null;
	}

	return (
		<div className={className}>
			<div className="overlay"></div>
			<div className="box">
				<h3 className="text">{text}</h3>
				<div className="buttons">
					<Button width="120px" onClick={onConfirm}>
						Да
					</Button>
					<Button width="120px" onClick={onCancel}>
						Отмена
					</Button>
				</div>
			</div>
		</div>
	);
};

export const Modal = styled(ModalContainer)`
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	z-index: 20;

	& .overlay {
		background-color: rgba(0, 0, 0, 0.7);
		width: 100%;
		height: 100%;
	}

	& .box {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 30;

		padding: 20px;
		width: 400px;
		align-items: center;
		background: #fff;
		border: solid 3px #000;
	}

	& .text {
		margin: 0 0 20px 0;
		display: flex;
		justify-content: center;
	}

	& .buttons {
		display: flex;
		justify-content: center;
	}

	& .buttons button {
		margin: 0 5px;
	}
`;
