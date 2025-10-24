import {useParams} from "react-router";
import {useEffect, useState} from "react";
import {useAuthStore} from "../store/useAuthStore";
import type {Pokemon} from "../lib/models/pokemonModels";

const PokemonPage = () => {
  const {id} = useParams();

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const addFavorite = useAuthStore((state) => state.addFavorite);
  const favorites = useAuthStore((state) => state.favorites);
  const session = useAuthStore((state) => state.user);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        if (!res.ok) throw new Error("Error al cargar el Pokémon");
        const data = await res.json();
        setPokemon(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [id]);

  if (loading) return <div>Cargando...</div>;
  if (error || !pokemon) return <div>Error: {error}</div>;

  const isFavorite = favorites.some((fav) => fav.id === pokemon.id);
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-6 max-w-sm w-full text-center">
        <figure>
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${parseInt(
              id!
            )}.svg`}
            alt={pokemon.name}
            className="w-40 h-40 mx-auto mb-4"
          />
        </figure>
        <h1 className="text-2xl font-bold capitalize mb-2">{pokemon.name}</h1>
        <p className="text-gray-700">
          <strong>Experiencia:</strong> {pokemon.base_experience}
        </p>
        <p className="text-gray-700">
          <strong>Tipo:</strong>{" "}
          {pokemon.types.map((t) => t.type.name).join(", ")}
        </p>
        <p className="text-gray-700">
          <strong>Habilidad:</strong>{" "}
          {pokemon.abilities.map((a) => a.ability.name).join(", ")}
        </p>
        {session && !isFavorite && (
          <button
            className="py-2 cursor-pointer px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
            onClick={() => addFavorite(pokemon)}
          >
            Capturar Pokemon
          </button>
        )}
        {session && isFavorite && (
          <span className="bg-green-100 text-green-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-green-900 dark:text-green-300">
            Capturado
          </span>
        )}
      </div>
    </div>
  );
};

export default PokemonPage;
