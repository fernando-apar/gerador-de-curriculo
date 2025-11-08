
import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => {
  return (
    <section className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 border-b-2 border-indigo-200 dark:border-indigo-800 pb-2 mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Section;
