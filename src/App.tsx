import {useEffect} from "react";
import AppRouter from "./AppRouter";
import {useAuthStore} from "./store/useAuthStore";

function App() {
  const {isAuthenticated, restoreSession} = useAuthStore();
  useEffect(() => {
    restoreSession();
  }, [restoreSession]);
  return (
    <>
      <AppRouter />
    </>
  );
}

export default App;
