import styled from 'styled-components';

const TableRowContainer = ({ className, children }) => {
	return <div className={className}>{children}</div>;
};

export const TableRow = styled(TableRowContainer)`
	display: flex;
	// width: 100%;
	align-items: center;
	border: ${({ border }) => (border ? '1px solid #000' : 'none')};

	& div {
		padding: 0 10px;
	}

	& .login-column {
		width: 172px;
	}

	& .registered-at-column {
		width: 213px;
	}

	& .role-column {
		width: auto;
	}

	& select {
		font-size: 16px;
		padding: 5px;
	}
`;
