import {NavLink} from "react-router";
import {useAuthStore} from "../store/useAuthStore";

const MisPokemonesPage = () => {
  const favorites = useAuthStore((state) => state.favorites);
  if (favorites.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-600 text-lg">
        No tienes Pokémon favoritos aún.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Tus Pokémon Favoritos
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {favorites.map((pokemon) => (
          <NavLink
            to={`/pokemon/${pokemon.id}`}
            key={pokemon.id}
            className="bg-white rounded-2xl shadow-md p-4 text-center hover:shadow-xl transition"
          >
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`}
              alt={pokemon.name}
              className="w-24 h-24 mx-auto mb-2"
            />
            <h2 className="text-xl font-semibold capitalize">{pokemon.name}</h2>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default MisPokemonesPage;
