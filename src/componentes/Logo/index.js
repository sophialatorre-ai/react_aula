import logo from '../../imagens/logo.svg';
import styled from 'styled-components';

const Logo1 = styled.div`
  display: flex;
  font-size: 30px;
`
const LogoImg = styled.img`
    margin-right: 10px;
`


function Logo() {
    return (
        <Logo1>
            <LogoImg src={logo} alt='logo'></LogoImg>
            <p><strong>SENAI Books</strong></p>
        </Logo1>
    )
}

export default Logo