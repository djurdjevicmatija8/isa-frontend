"use client";
import { useState, useEffect } from "react";
import api from "@/utils/api";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);

  const [title, setTitle] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [genreId, setGenreId] = useState("");

  const [newAuthorName, setNewAuthorName] = useState("");
  const [newAuthorLastName, setNewAuthorLastName] = useState("");
  const [newGenreName, setNewGenreName] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("jwtToken")) {
      router.push("/login");
      return;
    }
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const resBooks = await api.get("/knjige");
      const resAuthors = await api.get("/autori");
      const resGenres = await api.get("/zanrovi");
      
      setBooks(resBooks.data);
      setAuthors(resAuthors.data);
      setGenres(resGenres.data);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  };

  const addAuthor = async (e) => {
    e.preventDefault();
    try {
      await api.post("/autori", { ime: newAuthorName, prezime: newAuthorLastName });
      setNewAuthorName(""); setNewAuthorLastName("");
      loadData();
    } catch (err) { alert("Greška!"); }
  };

  const addGenre = async (e) => {
    e.preventDefault();
    try {
      await api.post("/zanrovi", { naziv: newGenreName });
      setNewGenreName("");
      loadData();
    } catch (err) { alert("Greška!"); }
  };

  const addBook = async (e) => {
    e.preventDefault();
    try {
      await api.post("/knjige", {
        naslov: title,
        autorKnjige: { id: parseInt(authorId) },
        zanroviKnjige: [{ id: parseInt(genreId) }],
      });
      setTitle(""); setAuthorId(""); setGenreId("");
      loadData();
    } catch (err) { alert("Greška pri dodavanju knjige"); }
  };

  const deleteBook = async (id) => {
    if (window.confirm("Obriši knjigu?")) {
      try {
        await api.delete(`/knjige/${id}`);
        loadData();
      } catch (err) { alert("Greška!"); }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-black">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between border-b pb-4">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <div className="flex gap-3">
            <button onClick={() => { localStorage.clear(); router.push("/"); }} className="rounded bg-red-500 px-4 py-2 font-semibold text-white">
              Odjavi se
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-8">
          <div className="rounded bg-white p-6 shadow-sm border">
            <h3 className="mb-4 font-bold text-gray-700">Dodaj Autora</h3>
            <form onSubmit={addAuthor} className="flex gap-2 text-black">
              <input type="text" placeholder="Ime" className="w-full border p-2" value={newAuthorName} onChange={(e) => setNewAuthorName(e.target.value)} />
              <input type="text" placeholder="Prezime" className="w-full border p-2" value={newAuthorLastName} onChange={(e) => setNewAuthorLastName(e.target.value)} />
              <button className="bg-blue-600 px-4 py-2 text-white rounded">Dodaj</button>
            </form>
          </div>

          <div className="rounded bg-white p-6 shadow-sm border">
            <h3 className="mb-4 font-bold text-gray-700">Dodaj Žanr</h3>
            <form onSubmit={addGenre} className="flex gap-2">
              <input type="text" placeholder="Naziv" className="w-full border p-2" value={newGenreName} onChange={(e) => setNewGenreName(e.target.value)} />
              <button className="bg-purple-600 px-4 py-2 text-white rounded">Dodaj</button>
            </form>
          </div>
        </div>

        <div className="mb-8 rounded bg-white p-6 shadow-sm border">
          <h3 className="mb-4 font-bold text-gray-700">Nova Knjiga</h3>
          <form onSubmit={addBook} className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <input type="text" placeholder="Naslov" className="border p-2" value={title} onChange={(e) => setTitle(e.target.value)} />
            <select className="border p-2 bg-white" value={authorId} onChange={(e) => setAuthorId(e.target.value)}>
              <option value="">-- Izaberi Autora --</option>
              {authors.map(a => <option key={a.id} value={a.id}>{a.ime} {a.prezime}</option>)}
            </select>
            <select className="border p-2 bg-white" value={genreId} onChange={(e) => setGenreId(e.target.value)}>
              <option value="">-- Izaberi Žanr --</option>
              {genres.map(z => <option key={z.id} value={z.id}>{z.naziv}</option>)}
            </select>
            <button className="bg-green-600 p-2 text-white font-bold rounded">Sačuvaj</button>
          </form>
        </div>

        <div className="rounded bg-white p-6 shadow-sm border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50 text-gray-600">
                <th className="p-3">Naslov</th>
                <th className="p-3">Autor</th>
                <th className="p-3">Žanrovi</th>
                <th className="p-3">Akcije</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              {books.map((book) => (
                <tr key={book.id} className="border-b">
                  <td className="p-3 font-medium">{book.naslov}</td>
                  <td className="p-3">{book.autorKnjige?.ime} {book.autorKnjige?.prezime}</td>
                  <td className="p-3">{book.zanroviKnjige?.map(z => z.naziv).join(", ")}</td>
                  <td className="p-3">
                    <button onClick={() => deleteBook(book.id)} className="text-red-500 hover:underline">Obriši</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}