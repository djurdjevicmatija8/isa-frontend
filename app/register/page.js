"use client";
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Register() {
  const [user, setUser] = useState({ ime: '', prezime: '', email: '', password: '' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('http://localhost:8080/api/auth/register', user);
      router.push('/login?registered=true');
    } catch (err) {
      setError('Greška pri registraciji. Proverite podatke ili da li email već postoji.');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded-lg shadow-lg w-96 border border-gray-100">
        <h2 className="text-2xl mb-6 font-bold text-center">Registracija</h2>
        
        {error && <p className="text-red-500 mb-4 text-sm text-center">{error}</p>}

        <input type="text" placeholder="Ime" required
          className="w-full border border-gray-300 p-2 mb-4 rounded text-black"
          onChange={(e) => setUser({...user, ime: e.target.value})} />
        
        <input type="text" placeholder="Prezime" required
          className="w-full border border-gray-300 p-2 mb-4 rounded text-black"
          onChange={(e) => setUser({...user, prezime: e.target.value})} />
        
        <input type="email" placeholder="Email" required
          className="w-full border border-gray-300 p-2 mb-4 rounded text-black"
          onChange={(e) => setUser({...user, email: e.target.value})} />
        
        <input type="password" placeholder="Lozinka" required
          className="w-full border border-gray-300 p-2 mb-6 rounded text-black"
          onChange={(e) => setUser({...user, password: e.target.value})} />
        
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700">
          Napravi nalog
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          Već imate nalog? <Link href="/login" className="text-blue-600 hover:underline">Prijavite se</Link>
        </p>
      </form>
    </div>
  );
}