import styled from "styled-components";
import { useFilmes } from "../../hooks/useFilmes";
import { FilmeCard } from "../../components/filme-card";

const ListaFilmes = styled.div`
  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));

  gap: 16px;
`

function Home() {
  const { filmes } = useFilmes();

  return (
        <ListaFilmes>
          {filmes.map((filme) => (
            <FilmeCard
              key={filme.id}
              titulo={filme.titulo}
              genero={filme.genero ? filme.genero.name : "Desconhecido"}
              ano={filme.ano}
              nota={Number(filme.nota)}
            />
          ))}
        </ListaFilmes>
  );
}

export default Home;
