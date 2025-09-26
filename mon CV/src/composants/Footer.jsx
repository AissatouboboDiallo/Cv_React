import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 mt-10 py-4">
      <div className="max-w-screen-lg mx-auto px-4 text-center text-gray-700 font-sans text-sm">
        <p className="mb-2">
          Disponible pour missions freelance en développement web fullstack, passionnée par la création de solutions digitales innovantes et performantes.
        </p>
        <p className="mb-1">
          Toujours ouverte à échanger sur vos projets et opportunités.
        </p>
        <p>
          <a href="https://github.com/AissatouboboDiallo" className="text-blue-700 hover:underline mx-2" target="_blank" rel="noreferrer">
            GitHub
          </a>
          |
          <a href="mailto:aissatoubobo094@gmail.com" className="text-blue-700 hover:underline mx-2">
            Email
          </a>
          |
          <span className="mx-2">+224 625856136</span>
        </p>
      </div>
    </footer>
  );
}
