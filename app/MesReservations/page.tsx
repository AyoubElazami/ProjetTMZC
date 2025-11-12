'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Reservation {
  id: number;
  dateHeure: string;
  nom: string;
  email: string;
  moniteur_id: number;
}

const MesReservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReservations = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError("Vous devez être connecté.");
          setLoading(false);
          return;
        }
        const response = await axios.get('http://localhost:5000/api/seances/mes-reservations', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReservations(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Erreur lors du chargement des réservations.");
      } finally {
        setLoading(false);
      }
    };
    fetchReservations();
  }, []);

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-white to-green-100 font-sans">
      {/* Dashboard à gauche */}
      <aside className="w-64 bg-white shadow-xl p-6 border-r border-gray-200 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl text-green-600 font-bold text-center mb-10">Mon Espace</h2>
          <ul className="space-y-6 text-gray-700">
            <li>
              <a href="/" className="flex items-center space-x-3 hover:text-green-600 cursor-pointer">
                <img
                  src="https://img.icons8.com/?size=100&id=iPqKoSmxmAyJ&format=png&color=000000"
                  className="w-6 h-6"
                  alt="Accueil"
                />
                <span>Accueil</span>
              </a>
            </li>
            <li>
              <a
                href="/MesReservations"
                className="flex items-center space-x-3 hover:text-green-600 cursor-pointer font-semibold text-green-700"
              >
                <img
                  src="https://img.icons8.com/?size=100&id=xOiIkQtdbcaI&format=png&color=000000"
                  className="w-6 h-6"
                  alt="Mes réservations"
                />
                <span>Mes réservations</span>
              </a>
            </li>
            <li>
              <a href="/Profil" className="flex items-center space-x-3 hover:text-green-600 cursor-pointer">
                <img
                  src="https://img.icons8.com/?size=100&id=KGfitZgTwrZL&format=png&color=000000"
                  className="w-6 h-6"
                  alt="Profil"
                />
                <span>Profil</span>
              </a>
            </li>
          </ul>
        </div>
        <button className="bg-red-600 text-white font-medium py-1 px-4 rounded hover:bg-red-700 transition">
          Déconnexion
        </button>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-10 max-w-7xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">📖 Mes Réservations</h1>

        {loading && <p className="text-center">Chargement...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reservations.map((d) => {
            const date = new Date(d.dateHeure);
            const jour = date.toLocaleDateString('fr-FR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            });
            const heure = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
            return (
              <div
                key={d.id}
                className="bg-green-100 border border-green-400 rounded-xl p-6 shadow-md hover:shadow-lg transition duration-200"
              >
                <p className="text-lg font-semibold mb-2 text-green-800">📅 {jour}</p>
                <p className="mb-1">🕒 <strong>{heure}</strong></p>
                <p className="text-gray-700">
                  <strong>Moniteur :</strong> {d.nom}
                </p>
                <p className="text-sm text-gray-500">📧 {d.email}</p>
              </div>
            );
          })}
        </div>

        {!loading && reservations.length === 0 && (
          <p className="text-center italic text-gray-500 mt-10">Aucune réservation pour le moment.</p>
        )}
      </main>
    </div>
  );
};

export default MesReservations;
