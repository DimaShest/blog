import { useEffect, useState } from 'react';
import { useServerRequest } from '../../hooks';
import { PrivateContent, H2 } from '../../components';
import { TableRow, UserRow } from './components';
import { ROLE } from '../../constants';
import { useSelector } from 'react-redux';
import { checkAccess } from '../../utils';
import styled from 'styled-components';

const UsersContainer = ({ className }) => {
	const [users, setUsers] = useState([]);
	const [roles, setRoles] = useState([]);
	const [serverError, setServerError] = useState(null);
	const userRole = useSelector(({ user }) => user.roleId);

	const serverRequest = useServerRequest();
	const [shouldUpdateUsers, setShouldUpdateUsers] = useState(false);

	useEffect(() => {
		if (!checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}

		Promise.all([serverRequest('fetchUsers'), serverRequest('fetchRoles')]).then(
			([usersRes, rolesRes]) => {
				if (usersRes.error || rolesRes.error) {
					setServerError(usersRes.error || rolesRes.error);
					return;
				}
				setUsers(usersRes.res);
				setRoles(rolesRes.res);
			},
		);
	}, [serverRequest, shouldUpdateUsers, userRole]);

	const onRemoveUser = (userId) => {
		if (checkAccess([ROLE.ADMIN], userRole)) {
			return;
		}

		serverRequest('removeUser', userId).then(() => {
			setShouldUpdateUsers(!shouldUpdateUsers);
		});
	};

	return (
		<PrivateContent access={[ROLE.ADMIN]} serverError={serverError}>
			<div className={className}>
				<H2>Пользователи</H2>
				<div>
					<TableRow>
						<div className="login-column">Логин</div>
						<div className="registered-at-column">Дата регистрации</div>
						<div className="role-column">Роль</div>
					</TableRow>
					{users.map(({ id, login, registeredAt, roleId }) => (
						<UserRow
							key={id}
							id={id}
							login={login}
							registeredAt={registeredAt}
							roleId={roleId}
							roles={roles.filter(
								({ id: roleId }) => roleId !== ROLE.GUEST,
							)}
							onRemoveUser={() => onRemoveUser(id)}
						/>
					))}
				</div>
			</div>
		</PrivateContent>
	);
};

export const Users = styled(UsersContainer)`
	display: flex;
	flex-direction: column;
	margin: 0 auto 40px auto;
	width: 570px;
`;
