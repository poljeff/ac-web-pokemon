import {lazy, Suspense} from "react";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/Protected";
import MisPokemonesPage from "./pages/MyPokemons";
import PokemonPage from "./pages/Pokemon";
import {useAuthStore} from "./store/useAuthStore";

const HomePage = lazy(() => import("./pages/Home"));
// const PokemonPage = lazy(() => import("./pages/Pokemon"));
const LoginPage = lazy(() => import("./pages/login"));

const AppRouter = () => {
  const {isAuthenticated} = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Suspense
              fallback={
                <div className="flex flex-col justify-center items-center h-screen">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                  <p>Loading...</p>
                </div>
              }
            >
              <Layout />
            </Suspense>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="/pokemon/:id" element={<PokemonPage />} />

          <Route path="/auth" element={<LoginPage />} />
          <Route
            path="/mis-pokemones"
            element={
              <ProtectedRoute isAllowed={isAuthenticated} redirectTo="/auth">
                <MisPokemonesPage />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route path="/" element={<Navigate to="/" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
