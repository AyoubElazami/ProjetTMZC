import Image from "next/image";
import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* HEADER */}
      <header className="h-20 bg-gray-900 p-6 flex flex-col sm:flex-row justify-between text-amber-200">
        <div>
          <h3 className="text-center sm:text-left">
            TABLEAU DE BORD
          </h3>
        </div>
        <div>
          <h2 className="text-center sm:text-right">
            Profile
          </h2>
        </div>
      </header>

      <div className="flex flex-col sm:flex-row">
        {/* Sidebar (menu de navigation) */}
        <div className="p-6 h-auto bg-gray-400 w-full sm:w-60 text-white">
          <h1 className="py-3">Tableau de bord</h1>
          <h1 className="py-3">Seances</h1>
          <h1 className="py-3">Réserver une séance</h1>
          <h1 className="py-3">Progression</h1>
          <h1 className="py-3">Notifications</h1>
          <h1 className="py-3">Profil</h1>
        </div>

        {/* Contenu principal */}
        <div className="flex flex-col sm:flex-row p-6 sm:p-20 w-full">
          {/* Première carte */}
          <div className="w-full sm:w-140 bg-white border-2 border-gray-900 rounded-lg shadow-md p-6 mb-6 sm:mb-0 sm:mr-6">
            <h3 className="font-semibold">Contenu 1</h3>
            <p>Ce serait ici le contenu de la première carte.</p>
          </div>

          {/* Deuxième carte */}
          <div className="w-full sm:w-140 border-2 border-gray-900 rounded-lg shadow-md p-6">
            <h3 className="font-semibold">Contenu 2</h3>
            <p>Ce serait ici le contenu de la deuxième carte.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
