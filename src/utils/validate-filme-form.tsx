import type { FilmeFormData, FormErros } from "../types";

export const validateFilmeForm = (formData: FilmeFormData) => {
  const errors: FormErros = {};

  if (!formData.titulo) errors.titulo = "Título obrigatório";
  if (!formData.diretor) errors.diretor = "Diretor obrigatório";
  if (!formData.ano || isNaN(Number(formData.ano))) errors.ano = "Ano deve ser um número";
  if (!formData.generoId) errors.generoId = "Gênero obrigatório";
  if (!formData.nota || 
        isNaN(Number(formData.nota)) || 
        Number(formData.nota) > 10 || 
        Number(formData.nota) < 0) 
            errors.nota = "Nota inválida, deve ser de 0 a 10";

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};