import {useState, useEffect} from "react";
import {NavLink} from "react-router";
import PokemonList from "./login/components/PokemonList";

const HomePage = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://pokeapi.co/api/v2/pokemon?offset=1&limit=20"
        );
        if (!res.ok) throw new Error("Error al cargar el Pokemones");
        const data = await res.json();
        setPokemons(data.results);
        setLoading(false);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  return (
    <div className=" bg-gray-100 py-8 px-4 flex justify-center">
      <div className="w-full max-w-4xl bg-white shadow-md rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Pokemones</h2>

        {loading ? (
          <p className="text-center text-gray-500">Cargando...</p>
        ) : (
          <PokemonList data={pokemons} />
        )}

        {error && <p className="text-center text-red-500 mb-4">{error}</p>}
      </div>
    </div>
  );
};

export default HomePage;
