import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../../../actions';
import { Button, Icon } from '../../../../components';
import { ROLE } from '../../../../constants';
import { checkAccess } from '../../../../utils';
import styled from 'styled-components';

const RightAligned = styled.div`
	display: flex;
	justify-content: end;
	align-items: center;
	height: 32px;
`;

const UserName = styled.div`
	font-size: 18px;
	font-weight: bold;
`;

export const ControlPanel = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const login = useSelector(({ user }) => user.login);
	const userRole = useSelector(({ user }) => user.roleId);
	const session = useSelector(({ user }) => user.session);

	const isAdmin = checkAccess([ROLE.ADMIN], userRole);

	const onLogout = () => {
		dispatch(logout(session));
		sessionStorage.removeItem('userData');
	};
	return (
		<div>
			<RightAligned>
				{userRole === ROLE.GUEST ? (
					<Button onClick={() => navigate('/login')}>Войти</Button>
				) : (
					<>
						<UserName>{login}</UserName>

						<Icon id="fa-sign-out" margin="0 0 0 16px" onClick={onLogout} />
					</>
				)}
			</RightAligned>
			<RightAligned>
				<Icon
					id="fa-backward"
					margin="10px 0 0 0px"
					onClick={() => navigate(-1)}
				/>
				{isAdmin && (
					<>
						<Link to="/post">
							<Icon id="fa-file-text-o" margin="10px 0 0 16px" />
						</Link>
						<Link to="/users">
							<Icon id="fa-users" margin="10px 0 0 16px" />
						</Link>
					</>
				)}
			</RightAligned>
		</div>
	);
};
