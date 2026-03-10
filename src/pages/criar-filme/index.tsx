import { useState } from "react";
import type { FilmeFormData, FormErros } from "../../types";
import FilmeForm from "./components/filme-form";
import { useGeneros } from "../../hooks/useGeneros";
import { validateFilmeForm } from "../../utils/validate-filme-form";
import { useFilmes } from "../../hooks/useFilmes";

const formularioVazio: FilmeFormData = {
    titulo: "",
    diretor: "",
    ano: "",
    generoId: "",
    nota: ""
}

function CriarFilme() {
    const [formData, setFormData] = useState<FilmeFormData>(formularioVazio);
    const [errors, setErrors] = useState<FormErros>({});
    const { salvarFilme, filmes }= useFilmes();


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const validation = validateFilmeForm(formData);

        if (validation.isValid) {
            salvarFilme(formData);
            alert("Filme adicionado com sucesso!");
            setFormData(formularioVazio);
        } else {
            setErrors(validation.errors);
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        
        const key = name as keyof FormErros
        if (errors[key]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
    }

    const generos = useGeneros();

    return (
        <FilmeForm formData={formData} generos={generos} erros={errors} onSubmit={handleSubmit} onChange={handleChange}/>
    )
}


export default CriarFilme;