'use client'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, mot_de_passe: password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || 'Erreur lors de la connexion')
        return
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('role', data.role)

      if (data.role === 'moniteur') {
        router.push('/Dashboard')
      } else if (data.role === 'eleve'){
        router.push('/DashboardEleve')

      }
    } catch (err) {
      setError('Erreur réseau, merci de réessayer.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-green-500 text-center mb-6">Connexion Auto-École</h1>
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Mot de passe"
            className="p-3 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
          type="password"
          placeholder="Confirmer le mot de passe"
          value={password}
          className="p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"          
          onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded-md transition">
            Se connecter
          </button>
        </form>
        {error && <p className="mt-4 text-red-500 text-center">{error}</p>}
        <p className="text-center mt-4 text-sm text-gray-400">
          Pas encore de compte ?{' '}
          <Link href="/auth/register" className="text-green-400 hover:underline">
            S’inscrire
          </Link>
        </p>
      </div>
    </div>
  )
}
