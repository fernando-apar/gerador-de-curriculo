
import React from 'react';
import DownloadIcon from './icons/ClipboardIcon';

interface ResumePreviewProps {
  html: string;
  isLoading: boolean;
  error: string | null;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ html, isLoading, error }) => {

  const handleDownloadPdf = () => {
    if (!html) return;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 250); // Timeout to allow content to render
    }
  };

  const Placeholder = () => (
    <div className="text-center p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg h-full flex flex-col justify-center items-center">
      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Seu currículo aparecerá aqui</h3>
      <p className="text-gray-500 dark:text-gray-400 mt-2">Preencha o formulário e clique em "Gerar Currículo" para começar.</p>
    </div>
  );
  
  const LoadingSpinner = () => (
      <div className="flex flex-col items-center justify-center h-full p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
          <svg className="animate-spin h-10 w-10 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300">A IA está criando seu currículo...</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Isso pode levar alguns segundos.</p>
      </div>
  );
  
  const ErrorMessage = () => (
     <div className="text-center p-8 border-2 border-dashed border-red-400 dark:border-red-600 rounded-lg h-full flex flex-col justify-center items-center bg-red-50 dark:bg-red-900/20">
      <h3 className="text-lg font-semibold text-red-700 dark:text-red-300">Ocorreu um Erro</h3>
      <p className="text-red-600 dark:text-red-400 mt-2">{error}</p>
    </div>
  );


  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;
  if (!html) return <Placeholder />;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md h-full flex flex-col">
      <div className="p-6 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Visualização</h2>
        <button
          onClick={handleDownloadPdf}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 flex items-center gap-2"
        >
          <DownloadIcon />
          Baixar PDF
        </button>
      </div>
      
      <div className="flex-grow p-2 bg-gray-200 dark:bg-gray-900 overflow-hidden">
        <iframe
          srcDoc={html}
          title="Pré-visualização do Currículo"
          className="w-full h-full border-0"
        />
      </div>
    </div>
  );
};

export default ResumePreview;
