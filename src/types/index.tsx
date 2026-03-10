export type Filme = {
    id: string;
    titulo: string;
    diretor: string;
    ano: string;
    genero: Genero;
    nota: string;
}

export interface FilmeSemId extends Omit<Filme, "id"> {}

export interface FilmeFormData extends Omit<FilmeSemId, "genero"> {
    generoId: string;
}

export interface Genero {
  id: string;
  name: string;
}

export type FormErros = { 
  [key in keyof Partial<FilmeFormData>]: string
}