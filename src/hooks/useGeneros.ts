import { useEffect, useState } from "react";
import type { Genero } from "../types";

export function useGeneros() {
    const [generos, setGeneros] = useState<Genero[]>([]);

    useEffect(() => {
        fetch("/generos.json")
            .then((response) => response.json())
            .then((data) => setGeneros(data))
            .catch((error) => console.error("Erro ao carregar gêneros:", error));
    }, []);

    return generos;
}