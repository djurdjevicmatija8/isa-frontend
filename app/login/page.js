"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/api/auth/login", {
        email: email,
        password: password
      });
      
      localStorage.setItem("jwtToken", response.data.token);
      localStorage.setItem("refreshToken", response.data.refreshToken);
      
      router.push("/dashboard");
    } catch (err) {
      alert("Neuspešna prijava. Proverite email i lozinku.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold">Prijava na sistem</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input type="email" placeholder="Email" required 
            className="w-full rounded border p-2 text-black"
            value={email} onChange={(e) => setEmail(e.target.value)} />
          
          <input type="password" placeholder="Lozinka" required 
            className="w-full rounded border p-2 text-black"
            value={password} onChange={(e) => setPassword(e.target.value)} />
          
          <button type="submit" className="w-full rounded bg-blue-600 p-2 font-semibold text-white hover:bg-blue-700">
            Uloguj se
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Nemaš nalog? <span onClick={() => router.push('/register')} className="text-blue-500 cursor-pointer hover:underline">Registruj se ovde</span>
        </p>
      </div>
    </div>
  );
}