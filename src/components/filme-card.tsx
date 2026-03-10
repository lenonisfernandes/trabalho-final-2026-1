import styled from "styled-components";

const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;

  padding: 18px;

  transition: 0.2s;

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Title = styled.h3`
  margin: 0 0 10px 0;
  font-size: 18px;
`;

const Meta = styled.div`
  display: flex;
  gap: 10px;

  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Stars = styled.div`
  margin-top: 6px;
  font-size: 16px;
  letter-spacing: 2px;
  color: #f5c518;
`
const Dot = styled.span`
  opacity: 0.6;
`;

type Props = {
  titulo: string
  genero: string
  ano: string
  nota: number
}

export function FilmeCard({ titulo, genero, ano, nota }: Props) {
  const estrelas =
  "⭐".repeat(nota) +
  "☆".repeat(10 - nota)

  return (
    <Card>

  <Title>{titulo}</Title>

  <Meta>
    <span>{genero}</span>
    <Dot>•</Dot>
    <span>{ano}</span>
  </Meta>

  <Stars>{estrelas}</Stars>

</Card>
  );
}