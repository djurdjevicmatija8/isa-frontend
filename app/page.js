"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    // Dohvatanje knjiga za javni prikaz
    axios.get("http://localhost:8080/api/knjige")
      .then((res) => {
        setBooks(res.data);
      })
      .catch((err) => {
        console.error("Error loading books:", err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between border-b pb-4">
          <h1 className="text-3xl font-bold">Javna Biblioteka</h1>
          <Link href="/login" className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
            Prijavi se / Upravljaj
          </Link>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-semibold">Spisak knjiga</h3>
          {books.length === 0 ? (
            <p className="text-gray-500">Trenutno nema dostupnih knjiga.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b bg-gray-100">
                    <th className="p-3">ID</th>
                    <th className="p-3">Naslov</th>
                    <th className="p-3">Autor</th>
                    <th className="p-3">Žanr</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{book.id}</td>
                      <td className="p-3 font-semibold">{book.naslov}</td>
                      <td className="p-3">
                        {book.autorKnjige ? `${book.autorKnjige.ime} ${book.autorKnjige.prezime}` : "N/A"}
                      </td>
                      <td className="p-3">
                        {book.zanroviKnjige && book.zanroviKnjige.length > 0
                          ? book.zanroviKnjige.map((z) => z.naziv).join(", ")
                          : "Nema žanr"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}