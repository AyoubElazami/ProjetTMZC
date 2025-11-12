'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Profil = () => {
  const [profil, setProfil] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfil = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError("Non connecté");
          return;
        }

        const response = await axios.get('http://localhost:5000/api/utilisateur/profil', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProfil(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Erreur lors du chargement du profil.");
      }
    };

    fetchProfil();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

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
              <a href="/MesReservations" className="flex items-center space-x-3 hover:text-green-600 cursor-pointer">
                <img
                  src="https://img.icons8.com/?size=100&id=xOiIkQtdbcaI&format=png&color=000000"
                  className="w-6 h-6"
                  alt="Mes réservations"
                />
                <span>Mes réservations</span>
              </a>
            </li>
            <li>
              <a
                href="/Profil"
                className="flex items-center space-x-3 hover:text-green-600 cursor-pointer font-semibold text-green-700"
              >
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
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white font-medium py-1 px-4 rounded hover:bg-red-700 transition"
        >
          Déconnexion
        </button>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-10 max-w-3xl mx-auto w-full bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-green-700 mb-8 text-center">👤 Mon Profil</h1>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        {profil && (
          <div className="text-gray-800 text-lg space-y-4">
            <p>
              <strong>Nom :</strong> {profil.nom}
            </p>
            <p>
              <strong>Email :</strong> {profil.email}
            </p>
            <p>
              <strong>Rôle :</strong> {profil.role === 'eleve' ? 'Élève' : 'Moniteur'}
            </p>

            <button
              onClick={handleLogout}
              className="mt-8 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg w-full transition"
            >
              Se déconnecter
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Profil;
