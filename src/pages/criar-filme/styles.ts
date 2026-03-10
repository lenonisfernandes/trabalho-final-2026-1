import styled from "styled-components";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
`;

export const Input = styled.input<{ $invalid?: boolean }>`
  padding: 10px 12px;

  border-radius: 6px;

  border: 1px solid
    ${({ theme, $invalid }) =>
      $invalid ? theme.colors.primary : theme.colors.border};

  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};

  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Select = styled.select<{ $invalid?: boolean }>`
  padding: 10px 12px;

  border-radius: 6px;

  border: 1px solid
    ${({ theme, $invalid }) =>
      $invalid ? theme.colors.primary : theme.colors.border};

  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};

  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Button = styled.button`
  margin-top: 10px;

  padding: 10px 14px;

  border: none;
  border-radius: 6px;

  font-weight: 600;

  background: ${({ theme }) => theme.colors.primary};
  color: white;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;