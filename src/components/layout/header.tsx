import logo from "../../assets/logo.jpg";
import {
  HeaderContainer,
  HeaderContent,
  Logo,
  Nav,
  NavLink
} from "./styles";

function Header() {
  return (
    <HeaderContainer>
      <HeaderContent>

        <Logo src={logo} alt="Logo" />

        <Nav>
          <NavLink href="/">Home</NavLink>
          <NavLink href="/criar-filme">Criar Filme</NavLink>
        </Nav>

      </HeaderContent>
    </HeaderContainer>
  );
}

export default Header;