import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Credenciales inválidas");
      const data = await res.json();
      localStorage.setItem("token", data.token);
      setMessage("Login exitoso ✅");
    } catch (err) {
      setMessage(err.message || "Error al iniciar sesión");
    }
  };

  return (
    <div className="tw:min-h-screen tw:flex tw:items-center tw:justify-center tw:bg-gray-100 tw:px-4">
      <form onSubmit={handleSubmit} className="tw:bg-white tw:p-8 tw:rounded-2xl tw:shadow-xl tw:w-full tw:max-w-md">
        <h1 className="tw:text-2xl tw:font-bold tw:text-center tw:mb-6 tw:text-gray-800">Iniciar Sesión</h1>

        <label className="tw:block tw:mb-2 tw:text-sm tw:font-semibold tw:text-gray-700">Correo electrónico</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="tw:w-full tw:mb-4 tw:px-4 tw:py-2 tw:border tw:border-gray-300 tw:rounded-lg tw:focus:outline-none tw:focus:ring-2 tw:focus:ring-blue-400"
          required
        />

        <label className="tw:block tw:mb-2 tw:text-sm tw:font-semibold tw:text-gray-700">Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="tw:w-full tw:mb-4 tw:px-4 tw:py-2 tw:border tw:border-gray-300 tw:rounded-lg tw:focus:outline-none tw:focus:ring-2 tw:focus:ring-blue-400"
          required
        />

        <button
          type="submit"
          className="tw:w-full tw:bg-blue-600 hover:tw:bg-blue-700 tw:text-white tw:py-2 tw:rounded-lg tw:font-semibold tw:transition tw:duration-200"
        >
          Ingresar
        </button>

        {message && (
          <p className="tw-mt-4 tw-text-center tw-text-sm tw:text-red-500">{message}</p>
        )}
      </form>
    </div>
  );
}
