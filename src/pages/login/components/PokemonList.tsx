import {NavLink} from "react-router";
import type {Pokemon} from "../../../lib/models/pokemonModels";
type Props = {
  data: Pokemon[];
};

const PokemonList = ({data}: Props) => {
  return (
    <ul className="space-y-2">
      {data.map((pokemon, index) => (
        <li
          key={pokemon.name}
          className="flex items-center cursor-pointer justify-between p-3 bg-blue-100 rounded-lg hover:bg-blue-400 transition"
        >
          <NavLink
            to={`/pokemon/${index + 1}`}
            className="relative w-full flex"
          >
            <figure>
              <img
                width={200}
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${
                  index + 1
                }.svg`}
                alt=""
              />
            </figure>
            <span className="capitalize font-medium">
              {index + 1}. {pokemon.name}
            </span>
            <button className="absolute top-1 right-1 " type="button">
              ♥
            </button>
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default PokemonList;
