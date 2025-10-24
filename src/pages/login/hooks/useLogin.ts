import { loginRequest } from "../services/loginService";
import { useNavigate } from "react-router";
import { useState, type FormEvent } from "react";
import { useAuthStore } from "../../../store/useAuthStore";

export const useLogin = () => {
  const { login } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [username, setUsername] = useState("ash@mail.com");
  const [password, setPassword] = useState("123qwe");

  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await loginRequest(username, password);
      login(res.name);
      navigate("/");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    handleSubmit,
    error,
    loading,
  };
};
