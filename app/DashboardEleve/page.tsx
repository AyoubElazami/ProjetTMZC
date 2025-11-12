'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface Disponibilite {
  id: number;
  dateHeure: string;
  nom: string;
  email: string;
  moniteur_id: number;
}

const DisponibilitesEleve = () => {
  const [disponibilites, setDisponibilites] = useState<Disponibilite[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    const fetchDisponibilites = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError("Vous devez être connecté.");
          setLoading(false);
          return;
        }
        const response = await axios.get('http://localhost:5000/api/disponibilites/u', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDisponibilites(response.data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Erreur lors du chargement.");
      } finally {
        setLoading(false);
      }
    };
    fetchDisponibilites();
  }, []);

  const reserverSeance = async (moniteurId: number, dateHeure: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return setError("Non autorisé.");

      await axios.post(
        'http://localhost:5000/api/seances/reserver',
        { moniteurId, dateHeure },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess("Réservation effectuée avec succès !");
      setTimeout(() => setSuccess(null), 4000);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erreur de réservation.");
      setTimeout(() => setError(null), 4000);
    }
  };

  const dispoDuJour = selectedDate
    ? disponibilites.filter(d => {
        const dispoDate = new Date(d.dateHeure);
        return (
          dispoDate.getFullYear() === selectedDate.getFullYear() &&
          dispoDate.getMonth() === selectedDate.getMonth() &&
          dispoDate.getDate() === selectedDate.getDate()
        );
      })
    : [];

  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view !== 'month') return null;
    const infos = disponibilites.filter(d => {
      const dispoDate = new Date(d.dateHeure);
      return (
        dispoDate.getFullYear() === date.getFullYear() &&
        dispoDate.getMonth() === date.getMonth() &&
        dispoDate.getDate() === date.getDate()
      );
    });
    if (infos.length === 0) return null;
    return (
      <div className="calendar-seance">
        {infos.map((d, idx) => (
          <div key={idx}>
            <strong>
              {new Date(d.dateHeure).toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </strong>
            <br />
            <strong>{d.nom}</strong>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <style jsx global>{`
        /* Calendrier prend 100% largeur */
        .react-calendar {
          width: 100% !important;
          border: none;
          font-weight: 600; /* rend tout le calendrier en gras */
        }

        /* Styliser les jours pour qu'ils soient bien espacés */
        .react-calendar__tile {
          padding: 0.5rem !important;
          font-weight: 700 !important;
          position: relative;
        }

        /* Style pour la div interne contenant les séances */
        .calendar-seance {
          background-color: #a7f3d0; /* vert clair Tailwind */
          color: #065f46; /* vert foncé */
          border-radius: 0.375rem; /* rounded-md */
          font-weight: 700;
          padding: 2px 4px;
          margin-top: 2px;
          max-height: 4.5rem;
          overflow-y: auto;
          font-size: 0.7rem;
          line-height: 1rem;
        }

        /* Scrollbar fine pour les tuiles si overflow */
        .calendar-seance::-webkit-scrollbar {
          width: 4px;
        }
        .calendar-seance::-webkit-scrollbar-thumb {
          background-color: rgba(6, 95, 70, 0.7);
          border-radius: 10px;
        }
      `}</style>

      <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-white to-green-100 font-sans">
        <aside className="w-64 bg-white shadow-xl p-6 border-r border-gray-200 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl text-green-600 font-bold text-center mb-10">Mon Espace</h2>
            <ul className="space-y-6 text-gray-700">
              <li className="flex items-center space-x-3 hover:text-green-600 cursor-pointer">
                <img
                  src="https://img.icons8.com/?size=100&id=iPqKoSmxmAyJ&format=png&color=000000"
                  className="w-6 h-6"
                  alt="Accueil"
                />
                <span>Accueil</span>
              </li>
              <li className="flex items-center space-x-3 hover:text-green-600 cursor-pointer">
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

        <main className="flex-1 p-10">
          <h1 className="text-3xl font-bold text-green-700 mb-6">📅 Réserver une séance</h1>
          {loading && <p>Chargement des disponibilités...</p>}
          {error && <p className="text-red-500">{error}</p>}
          {success && <p className="text-green-500">{success}</p>}

          <div className="bg-white p-6 rounded-xl shadow-lg mb-10 w-full max-w-7xl mx-auto">
            <Calendar
              onChange={(value) => setSelectedDate(value instanceof Date ? value : null)}
              value={selectedDate}
              tileContent={tileContent}
              calendarType="iso8601"
              locale="fr-FR"
              nextLabel="▶"
              prevLabel="◀"
              next2Label={null}
              prev2Label={null}
              className="w-full text-sm"
            />
          </div>

          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            {selectedDate
              ? `Disponibilités le ${selectedDate.toLocaleDateString('fr-FR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}`
              : 'Sélectionnez une date'}
          </h2>

          {selectedDate && dispoDuJour.length === 0 && (
            <p className="italic text-gray-500">Aucune disponibilité pour cette date.</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dispoDuJour.map((d) => {
              const heure = new Date(d.dateHeure).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
              return (
                <div
                  key={d.id}
                  className="bg-white border border-green-200 rounded-xl p-5 shadow-md hover:shadow-lg transition duration-200"
                >
                  <p className="text-lg font-semibold text-green-800">🕒 {heure}</p>
                  <p className="text-gray-700">
                    <strong>Moniteur :</strong> {d.nom}
                  </p>
                  <p className="text-sm text-gray-500">📧 {d.email}</p>
                  <button
                    className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition duration-200"
                    onClick={() => reserverSeance(d.moniteur_id, d.dateHeure)}
                  >
                    Réserver
                  </button>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </>
  );
};

export default DisponibilitesEleve;
