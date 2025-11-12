'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function RegisterMoniteur() {
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    email: '',
    mot_de_passe: '',
    telephone: ''
  })

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    try {
      console.log({ ...form, role: 'eleve' });

      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, role: 'moniteur' })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Erreur inconnue')
      alert(data.message)
    } catch (error: any) {
      alert(`Erreur lors de l’inscription : ${error.message}`)
      console.error(error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-green-500 text-center mb-6">Inscription Moniteur</h1>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input name="prenom" placeholder="Prénom" onChange={handleChange} className="input" required />
          <input name="nom" placeholder="Nom" onChange={handleChange} className="input" required />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} className="input" required />
          <input type="password" name="mot_de_passe" placeholder="Mot de passe" onChange={handleChange} className="input" required />
          <input name="telephone" placeholder="Téléphone" onChange={handleChange} className="input" required />
          <button type="submit" className="bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded-md">S'inscrire</button>
        </form>
        <p className="text-center mt-4 text-sm text-gray-400">
          Vous êtes élève ? <Link href="/auth/register-eleve" className="text-green-400 hover:underline">Inscription élève</Link>
        </p>
      </div>
    </div>
  )
}
