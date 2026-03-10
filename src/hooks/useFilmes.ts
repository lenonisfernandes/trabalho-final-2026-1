import { useCallback, useEffect, useState } from "react";
import type { Filme, FilmeFormData } from "../types";
import { useGeneros } from "./useGeneros";

const STORAGE_KEY = "@app/events";

export function useFilmes() {
    const [filmes, setFilmes] = useState<Filme[]>([]);
    const generos = useGeneros();

    useEffect(() => {
        const storedFilmes = localStorage.getItem(STORAGE_KEY);
        if (storedFilmes) {
            try {
                setFilmes(JSON.parse(storedFilmes));
            } catch (e) {
                console.log("Erro ao carregar filmes:", e);
            }
        }
    }, []);

    const salvarFilme = useCallback((form: FilmeFormData) => {
        const { generoId, ...rest } = form;

        const genero = generos.find(g => g.id === generoId);

        const novoFilme: Filme = {
            id: String(new Date().getTime()),
            genero: genero!,
            ...rest
        }
        const filmesAtualizados = [...filmes, novoFilme];
        setFilmes(filmesAtualizados);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filmesAtualizados));
    }, [filmes, generos]);


    return {
        filmes,
        salvarFilme
    };
}