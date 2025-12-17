import { Link } from 'react-router-dom';
import { Icon } from '../../../../components';
import styled from 'styled-components';

const LargeText = styled.div`
	font-weight: 700;
	font-size: 48px;
	line-height: 48px;
`;

const SmallText = styled.div`
	font-weight: bold;
	font-size: 20px;
	margin-left: 3px;
`;

const LogoContainer = ({ className }) => (
	<Link to="/" className={className}>
		<Icon id="fa-code" size="77px" margin="-18px 10px 0 0" />
		<div>
			<LargeText>Блог</LargeText>
			<SmallText>веб-разработчика</SmallText>
		</div>
	</Link>
);

export const Logo = styled(LogoContainer)`
	display: flex;
`;
