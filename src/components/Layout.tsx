import {NavLink, Outlet} from "react-router";
import {useAuthStore} from "../store/useAuthStore";

const Layout = () => {
  const session = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="">
      <header className="flex justify-between items-center p-2 border-b">
        <NavLink to="/">PokeApp</NavLink>
        {!session && (
          <NavLink
            to="/auth"
            className="py-2 px-4 cursor-pointer bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Iniciar sesión
          </NavLink>
        )}
        {session && <NavLink to="/mis-pokemones">ver mis pokemones</NavLink>}
        {session && (
          <>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm">
              Bienvenido {session}
            </span>
            <button
              onClick={() => {
                logout();
              }}
              className="py-2 cursor-pointer px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Salir
            </button>
          </>
        )}
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
