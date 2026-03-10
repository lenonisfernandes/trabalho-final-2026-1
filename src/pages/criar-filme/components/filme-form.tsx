import type { FormEvent } from "react";
import {
  FormFeedback,
  Form,
  FormGroup,
  Input,
  Label,
  Button,
} from "reactstrap";
import type { FilmeFormData, FormErros, Genero } from "../../../types";

interface FilmeFormProps {
  formData: FilmeFormData;
  generos: Genero[];
  erros: FormErros;
  onSubmit: (e: FormEvent) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function FilmeForm({
  formData,
  generos,
  erros,
  onSubmit,
  onChange,
}: FilmeFormProps) {
  return (
    <div style={{ maxWidth: "520px", margin: "40px auto" }}>
      <h2 style={{ marginBottom: "20px" }}>Cadastre um novo filme:</h2>

      <Form onSubmit={onSubmit}>
        <FormGroup className="mb-3">
          <Label htmlFor="titulo">Título:</Label>
          <Input
            name="titulo"
            value={formData.titulo}
            onChange={onChange}
            invalid={!!erros.titulo}
          />
          <FormFeedback>{erros.titulo}</FormFeedback>
        </FormGroup>
        <FormGroup className="mb-3">
          <Label htmlFor="diretor">Diretor:</Label>
          <Input
            name="diretor"
            value={formData.diretor}
            onChange={onChange}
            invalid={!!erros.diretor}
          />
          <FormFeedback>{erros.diretor}</FormFeedback>
        </FormGroup>
        <FormGroup className="mb-3">
          <Label htmlFor="ano">Ano:</Label>
          <Input
            name="ano"
            value={formData.ano}
            onChange={onChange}
            invalid={!!erros.ano}
          />
          <FormFeedback>{erros.ano}</FormFeedback>
        </FormGroup>
        <FormGroup className="mb-3">
          <Label htmlFor="generoId">Gênero:</Label>
          <Input
            type="select"
            name="generoId"
            value={formData.generoId}
            onChange={onChange}
            invalid={!!erros.generoId}
          >
            <option value="">Selecionar Gênero</option>
            {generos.map((genero) => (
              <option key={genero.id} value={genero.id}>
                {genero.name}
              </option>
            ))}
          </Input>
          <FormFeedback>{erros.generoId}</FormFeedback>
        </FormGroup>
        <FormGroup className="mb-3">
          <Label htmlFor="nota">Nota:</Label>
          <Input
            name="nota"
            value={formData.nota}
            onChange={onChange}
            invalid={!!erros.nota}
          />
          <FormFeedback>{erros.nota}</FormFeedback>
        </FormGroup>
        <Button color="primary" className="mt-3 w-100">
            Salvar
        </Button>      
      </Form>
    </div>
  );
}

export default FilmeForm;
