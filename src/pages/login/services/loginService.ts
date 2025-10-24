export const loginRequest = async (email: string, password: string) => {
  if (email === "ash@mail.com" && password === "123qwe") {
    return { id: "1", name: "Ash Ketchum", email };
  }

  throw new Error("Credenciales incorrectas");
};
