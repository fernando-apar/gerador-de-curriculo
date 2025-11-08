
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-indigo-600 dark:text-indigo-400">
          Gerador de Currículo com IA
        </h1>
        <p className="mt-2 text-md text-gray-600 dark:text-gray-300">
          Preencha seus dados e nossa IA criará um currículo profissional em PDF pronto para download.
        </p>
      </div>
    </header>
  );
};

export default Header;
