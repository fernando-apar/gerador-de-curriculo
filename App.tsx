
import React, { useState, useCallback } from 'react';
import { ResumeData, Education, Experience } from './types';
import { generateResumeHtml } from './services/geminiService';
import Header from './components/Header';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/GeneratedCode';
import { initialResumeData } from './constants';

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [generatedHtml, setGeneratedHtml] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateResume = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedHtml('');
    try {
      const script = await generateResumeHtml(resumeData);
      setGeneratedHtml(script);
    } catch (err) {
      setError('Falha ao gerar o currículo. Verifique sua chave de API e tente novamente.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [resumeData]);

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, { id: Date.now().toString(), institution: '', degree: '', period: '' }]
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    setResumeData(prev => {
      const newEducation = [...prev.education];
      newEducation[index] = { ...newEducation[index], [field]: value };
      return { ...prev, education: newEducation };
    });
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { id: Date.now().toString(), company: '', position: '', period: '', description: '' }]
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const updateExperience = (index: number, field: keyof Experience, value: string) => {
    setResumeData(prev => {
      const newExperience = [...prev.experience];
      newExperience[index] = { ...newExperience[index], [field]: value };
      return { ...prev, experience: newExperience };
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12">
          <div>
            <ResumeForm
              resumeData={resumeData}
              setResumeData={setResumeData}
              addEducation={addEducation}
              removeEducation={removeEducation}
              updateEducation={updateEducation}
              addExperience={addExperience}
              removeExperience={removeExperience}
              updateExperience={updateExperience}
            />
          </div>
          <div className="mt-8 lg:mt-0">
             <ResumePreview html={generatedHtml} isLoading={isLoading} error={error} />
          </div>
        </div>
      </main>
      <footer className="sticky bottom-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto flex justify-center">
          <button
            onClick={handleGenerateResume}
            disabled={isLoading}
            className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 disabled:bg-indigo-400 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Gerando Currículo...
              </div>
            ) : 'Gerar Currículo'}
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
