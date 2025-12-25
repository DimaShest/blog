import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../../../actions';
import { Button, Icon } from '../../../../components';
import { ROLE } from '../../../../constants';
import {
	selectUserLogin,
	selectUserRole,
	selectUserSession,
} from '../../../../selectors';
import styled from 'styled-components';

const RightAligned = styled.div`
	display: flex;
	justify-content: end;
	align-items: center;
	height: 32px;
`;

const Back = styled.div`
	&:hover {
		cursor: pointer;
	}
`;

const UserName = styled.div`
	font-size: 18px;
	font-weight: bold;
`;

export const ControlPanel = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const login = useSelector(selectUserLogin);
	const roleId = useSelector(selectUserRole);
	const session = useSelector(selectUserSession);

	return (
		<div>
			<RightAligned>
				{roleId === ROLE.GUEST ? (
					<Button onClick={() => navigate('/login')}>Войти</Button>
				) : (
					<>
						<UserName>{login}</UserName>
						<Back
							onClick={() => {
								dispatch(logout(session));
							}}
						>
							<Icon id="fa-sign-out" margin="0 0 0 16px" />
						</Back>
					</>
				)}
			</RightAligned>
			<RightAligned>
				<Back onClick={() => navigate(-1)}>
					<Icon id="fa-backward" margin="10px 0 0 0px" />
				</Back>
				<Link to="/post">
					<Icon id="fa-file-text-o" margin="10px 0 0 16px" />
				</Link>
				<Link to="/users">
					<Icon id="fa-users" margin="10px 0 0 16px" />
				</Link>
			</RightAligned>
		</div>
	);
};
