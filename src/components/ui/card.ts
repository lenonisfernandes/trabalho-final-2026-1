import styled from "styled-components";

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  height: 100%;
  border-radius: 10px;

  padding: 24px;

  box-shadow: 0 4px 12px rgba(0,0,0,0.25);

  transition: 0.2s;

&:hover {
  transform: translateY(-2px);
}
`;