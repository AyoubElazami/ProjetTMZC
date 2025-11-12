'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

interface Cours {
  id: number;
  dateHeure: string;
  eleve_id: number;
}

interface Eleve {
  id: number;
  nom: string;
  email: string;
}

interface Disponibilite {
  id: number;
  dateHeure: string;
}

export default function MoniteurDashboard() {
  const router = useRouter();

  const [cours, setCours] = useState<Cours[]>([]);
  const [eleves, setEleves] = useState<Eleve[]>([]);
  const [disponibilites, setDisponibilites] = useState<Disponibilite[]>([]);
  const [newDisponibilite, setNewDisponibilite] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token || role !== 'moniteur') {
      router.push('Auth/login');
      return;
    }

    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [coursRes, elevesRes, dispoRes] = await Promise.all([
          axios.get('http://localhost:5000/api/seances/moniteur', { headers }),
          axios.get('http://localhost:5000/api/moniteurs/mes-eleves', { headers }),
          axios.get('http://localhost:5000/api/disponibilites', { headers })
        ]);

        setCours(coursRes.data);
        setEleves(elevesRes.data);
        setDisponibilites(dispoRes.data);
      } catch (error) {
        console.error('Erreur lors de la récupération des données', error);
      }
    };

    fetchData();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    router.push('/login');
  };

  const getEleveNomById = (id: number) => {
    const eleve = eleves.find(e => e.id === id);
    return eleve ? eleve.nom : `Élève ID: ${id}`;
  };

  const handleAddDisponibilite = async () => {
    if (!newDisponibilite) {
      setError('Veuillez choisir une date et une heure.');
      setSuccess('');
      return;
    }
    setError('');
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      await axios.post('http://localhost:5000/api/disponibilites', { dateHeure: newDisponibilite }, { headers });
      setSuccess('Disponibilité ajoutée avec succès !');
      setNewDisponibilite('');

      const dispoRes = await axios.get('http://localhost:5000/api/disponibilites', { headers });
      setDisponibilites(dispoRes.data);
    } catch (err) {
      setError("Erreur lors de l'ajout de la disponibilité.");
      setSuccess('');
    }
  };

  const handleDeleteDisponibilite = async (id: number) => {
    const token = localStorage.getItem('token');
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.delete(`http://localhost:5000/api/disponibilites/${id}`, { headers });
      setDisponibilites(prev => prev.filter(d => d.id !== id));
    } catch (err) {
      console.error('Erreur suppression disponibilité :', err);
    }
  };

  const handleDeleteSeance = async (id: number) => {
    const token = localStorage.getItem('token');
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.delete(`http://localhost:5000/api/seances/${id}`, { headers });
      setCours(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      console.error('Erreur suppression cours :', err);
    }
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white flex flex-col p-6 space-y-4">
        <h2 className="text-2xl font-bold text-green-400 mb-8">Moniteur</h2>
        <nav className="flex flex-col space-y-4 text-sm">
          <a href="#cours" className="hover:text-green-400">📚 Mes Cours</a>
          <a href="#eleves" className="hover:text-green-400">👨‍🎓 Élèves inscrits</a>
          <a href="#dispos" className="hover:text-green-400">📅 Disponibilités</a>
        </nav>
        <button
          onClick={handleLogout}
          className="mt-auto bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
        >
          Déconnexion
        </button>
      </aside>

      <main className="flex-1 bg-gray-100 p-8">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-blue-600">Espace Moniteur</h1>
        </header>

        <section id="cours" className="mb-6 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">📚 Mes Cours</h2>
          {cours.length === 0 ? (
            <p className="text-gray-600 italic">Aucun cours pour le moment.</p>
          ) : (
            <ul className="space-y-2">
              {cours.map((cours) => (
                <li key={cours.id} className="border p-3 rounded bg-gray-50 flex justify-between items-center">
                  <span>🗓 {new Date(cours.dateHeure).toLocaleString('fr-FR')} — Élève : {getEleveNomById(cours.eleve_id)}</span>
                  <button onClick={() => handleDeleteSeance(cours.id)} className="text-red-500 hover:underline text-sm">Supprimer</button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="eleves" className="mb-6 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">👨‍🎓 Élèves inscrits</h2>
          {eleves.length === 0 ? (
            <p className="text-gray-600 italic">Aucun élève inscrit.</p>
          ) : (
            <ul className="space-y-2">
              {eleves.map((eleve) => (
                <li key={eleve.id} className="border p-3 rounded bg-gray-50">
                  👤 {eleve.nom} — 📧 {eleve.email}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="dispos" className="mb-6 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">📅 Disponibilités</h2>

          <div className="mb-4 flex items-center space-x-2">
            <input
              type="datetime-local"
              value={newDisponibilite}
              onChange={(e) => setNewDisponibilite(e.target.value)}
              className="border rounded px-3 py-2"
            />
            <button
              onClick={handleAddDisponibilite}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
            >
              Ajouter
            </button>
          </div>
          {error && <p className="text-red-600 mb-2">{error}</p>}
          {success && <p className="text-green-600 mb-2">{success}</p>}

          {disponibilites.length === 0 ? (
            <p className="text-gray-600 italic">Aucune disponibilité enregistrée.</p>
          ) : (
            <ul className="space-y-2">
              {disponibilites.map((d) => {
                const isPast = new Date(d.dateHeure) < new Date();
                return (
                  <li key={d.id} className={`border p-3 rounded flex justify-between items-center ${isPast ? 'bg-yellow-100' : 'bg-gray-50'}`}>
                    <span>{isPast ? '⏰' : '✅'} {new Date(d.dateHeure).toLocaleString('fr-FR')}</span>
                    {isPast && (
                      <button onClick={() => handleDeleteDisponibilite(d.id)} className="text-red-500 hover:underline text-sm">Supprimer</button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <footer className="text-center text-sm text-gray-500 mt-10">
          © {new Date().getFullYear()} MonAutoÉcole. Tous droits réservés.
        </footer>
      </main>
    </div>
  );
}
