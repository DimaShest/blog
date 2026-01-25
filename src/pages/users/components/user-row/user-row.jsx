import { useState } from 'react';
import PropTypes from 'prop-types';
import { useServerRequest } from '../../../../hooks';
import { Icon } from '../../../../components';
import { TableRow } from '../table-row/table-row';
import styled from 'styled-components';
import { PROP_TYPE } from '../../../../constants';

const UserRowContainer = ({
	className,
	id,
	login,
	registeredAt,
	roleId: userRoleId,
	roles,
	onRemoveUser,
}) => {
	const [initialRoleId, setInitialRoleId] = useState(userRoleId);
	const [selectedRoleId, setSelectedRoleId] = useState(userRoleId);
	const serverRequest = useServerRequest();

	const isSaveButtonDisabled = initialRoleId === selectedRoleId;

	const onSetUserRole = (userId, newUserRoleId) => {
		if (initialRoleId === newUserRoleId) return;

		serverRequest('setUserRole', userId, newUserRoleId).then(() => {
			if (initialRoleId !== newUserRoleId) {
				setInitialRoleId(newUserRoleId);
			}
		});
	};

	return (
		<div className={className}>
			<TableRow border={true}>
				<div className="login-column">{login}</div>
				<div className="registered-at-column">{registeredAt}</div>
				<div className="role-column">
					<select
						value={selectedRoleId}
						onChange={({ target }) => setSelectedRoleId(Number(target.value))}
					>
						{roles.map(({ id: roleId, name }) => (
							<option key={roleId} value={roleId}>
								{name}
							</option>
						))}
					</select>
				</div>

				<Icon
					id="fa-floppy-o"
					margin="0 0 0 10px"
					onClick={() => onSetUserRole(id, selectedRoleId)}
					disabled={isSaveButtonDisabled}
				/>
			</TableRow>
			<Icon id="fa-trash-o" margin="0 0 0 10px" onClick={onRemoveUser} />
		</div>
	);
};

export const UserRow = styled(UserRowContainer)`
	width: 100%;
	display: flex;
	margin: 10px 0 0 0;
`;

UserRow.propTypes = {
	id: PropTypes.string.isRequired,
	login: PropTypes.string.isRequired,
	registeredAt: PropTypes.string.isRequired,
	roleId: PROP_TYPE.ROLE_ID.isRequired,
	roles: PropTypes.arrayOf(PROP_TYPE.ROLE).isRequired,
	onRemoveUser: PropTypes.func.isRequired,
};
