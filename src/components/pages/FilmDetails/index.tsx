import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Film } from "../Home";


export const FilmDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [filmeDetalhe, setFilmeDetalhe] = useState<Film| null>(null);

  useEffect(() => {
    const fetchFilmeDetalhe = async () => {
      if (!id) return;

      const response = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
      const data = await response.json();
      setFilmeDetalhe(data);
    };

    fetchFilmeDetalhe();
  }, [id]);

  if (!filmeDetalhe) {
    return <div>Carregando...</div>;
  }

  return (
    	<main className="flex flex-col gap-6 items-center text-3xl p-6">
			<h1>{filmeDetalhe.title}</h1>

			<p>Director: {filmeDetalhe.director}</p>
			<p>Producer: {filmeDetalhe.producer}</p>
			<p>Release date: {filmeDetalhe.release_date}</p>
			<p>Rotten Tomatoes's score: {filmeDetalhe.rt_score}</p>
			<p>Description: {filmeDetalhe.description}</p>
		</main>
  );
};
