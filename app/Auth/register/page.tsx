'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function RegisterEleve() {
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    email: '',
    mot_de_passe: '',
    telephone: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      console.log({ ...form, role: 'eleve' });

      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, role: 'eleve' })
      })

      const data = await res.json()
      if (!res.ok) {
        alert(data.message || 'Erreur lors de l’inscription')
      } else {
        alert('Inscription réussie !')
      }
    } catch (err) {
      console.error('Erreur:', err)
      alert('Une erreur est survenue.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-green-500 text-center mb-6">Inscription Élève</h1>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            name="prenom"
            placeholder="Prénom"
            value={form.prenom}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 border border-gray-700"
            required
          />
          <input
            name="nom"
            placeholder="Nom"
            value={form.nom}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 border border-gray-700"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 border border-gray-700"
            required
          />
          <input
            type="password"
            name="mot_de_passe"
            placeholder="Mot de passe"
            value={form.mot_de_passe}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 border border-gray-700"
            required
          />
          <input
            name="telephone"
            placeholder="Téléphone"
            value={form.telephone}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 border border-gray-700"
            required
          />
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded-md"
          >
            S'inscrire
          </button>
        </form>
        <p className="text-center mt-4 text-sm text-gray-400">
          Vous êtes moniteur ?{' '}
          <Link href="/auth/register-moniteur" className="text-green-400 hover:underline">
            Inscription moniteur
          </Link>
        </p>
      </div>
    </div>
  )
}
