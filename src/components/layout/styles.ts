import { Navbar, NavbarBrand } from 'reactstrap';
import styled from 'styled-components';

export const StyledNavbar = styled(Navbar)`

`

export const StyledBrand = styled(NavbarBrand)`
    font-weight: bold;
    display: flex;
    gap: 10px;
    line-height: 2;
`

export const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1100px;

  margin: 40px auto;

  padding: 0 20px;
`
export const HeaderContainer = styled.header`
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const HeaderContent = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px 20px;

  display: flex;
  align-items: center;
`;

export const Logo = styled.img`
  height: 32px;
  border-radius: 6px;
  transition: 0.2s;

&:hover {
  transform: scale(1.05);
}
`;

export const Nav = styled.nav`
  display: flex;
  gap: 24px;

  margin-left: 24px;
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  font-weight: 500;

  transition: 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const FooterContainer = styled.footer`
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const FooterContent = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;