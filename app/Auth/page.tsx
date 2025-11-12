/*
  Fichier : /app/eleves/reservations/page.tsx
  Objectif : Affichage des séances disponibles dans un calendrier interactif (front uniquement)
*/

'use client'
import { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'

export default function ReservationCalendar() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [reserved, setReserved] = useState<number[]>([])

  const fakeSeances = [
    {
      id: 1,
      moniteur: 'Ahmed Karim',
      date: '2025-05-10',
      heure: '10:00',
      duree: 1,
    },
    {
      id: 2,
      moniteur: 'Yasmine Ben Ali',
      date: '2025-05-10',
      heure: '14:00',
      duree: 2,
    },
    {
      id: 3,
      moniteur: 'Ahmed Karim',
      date: '2025-05-11',
      heure: '09:00',
      duree: 1,
    },
  ]

  const dateStr = selectedDate.toISOString().split('T')[0]
  const seancesDuJour = fakeSeances.filter(s => s.date === dateStr)

  const reserver = (id: number) => {
    setReserved([...reserved, id])
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold text-green-400 mb-6">Réservation des séances</h1>
      <div className="flex gap-10">
      <Calendar
  onChange={(value) => value && setSelectedDate(value as Date)}
  value={selectedDate}
  className="react-calendar bg-gray-900 text-white rounded-lg shadow-lg p-4"
  tileClassName={({ date, view }) => {
    const dateStr = date.toISOString().split('T')[0]
    return [
      'rounded-lg',
      'text-sm',
      'hover:bg-green-600',
      'transition',
      'duration-200',
      'ease-in-out',
      'p-2',
      'm-1',
      selectedDate.toDateString() === date.toDateString()
        ? 'bg-green-600 text-white font-semibold'
        : 'bg-gray-800 text-white',
    ].join(' ')
  }}
/>


        <div className="flex-1">
          <h2 className="text-xl text-green-300 mb-4">
            Séances disponibles le {dateStr}
          </h2>
          {seancesDuJour.length === 0 ? (
            <p className="text-gray-400">Aucune séance disponible ce jour-là.</p>
          ) : (
            <ul className="space-y-4">
              {seancesDuJour.map(seance => (
                <li
                  key={seance.id}
                  className="bg-gray-800 p-4 rounded-lg flex justify-between items-center"
                >
                  <div>
                    <p>🕒 {seance.heure} — ⏳ {seance.duree}h</p>
                    <p>👨 {seance.moniteur}</p>
                  </div>
                  <button
                    className={`px-4 py-2 rounded font-medium ${
                      reserved.includes(seance.id)
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                    disabled={reserved.includes(seance.id)}
                    onClick={() => reserver(seance.id)}
                  >
                    {reserved.includes(seance.id) ? 'Réservé' : 'Réserver'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
