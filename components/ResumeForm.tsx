
import React from 'react';
import { ResumeData, Education, Experience } from '../types';
import Section from './Section';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';

interface ResumeFormProps {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  addEducation: () => void;
  removeEducation: (id: string) => void;
  updateEducation: (index: number, field: keyof Education, value: string) => void;
  addExperience: () => void;
  removeExperience: (id: string) => void;
  updateExperience: (index: number, field: keyof Experience, value: string) => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({
  resumeData,
  setResumeData,
  addEducation,
  removeEducation,
  updateEducation,
  addExperience,
  removeExperience,
  updateExperience
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name in resumeData.contact) {
      setResumeData(prev => ({
        ...prev,
        contact: { ...prev.contact, [name]: value }
      }));
    } else {
      setResumeData(prev => ({ ...prev, [name]: value }));
    }
  };
  
  const inputClass = "w-full px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors";
  const labelClass = "block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300";

  return (
    <div className="space-y-8">
      <Section title="Informações Pessoais">
        <div className="space-y-4">
          <div>
            <label htmlFor="fullName" className={labelClass}>Nome Completo</label>
            <input type="text" id="fullName" name="fullName" value={resumeData.fullName} onChange={handleInputChange} className={inputClass} placeholder="Ex: João da Silva" />
          </div>
          <div>
            <label htmlFor="profession" className={labelClass}>Profissão ou Cargo Desejado</label>
            <input type="text" id="profession" name="profession" value={resumeData.profession} onChange={handleInputChange} className={inputClass} placeholder="Ex: Engenheiro de Software" />
          </div>
        </div>
      </Section>

      <Section title="Contato">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className={labelClass}>Telefone</label>
            <input type="tel" id="phone" name="phone" value={resumeData.contact.phone} onChange={handleInputChange} className={inputClass} placeholder="(99) 99999-9999" />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>E-mail</label>
            <input type="email" id="email" name="email" value={resumeData.contact.email} onChange={handleInputChange} className={inputClass} placeholder="seu.email@exemplo.com" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="address" className={labelClass}>Endereço</label>
            <input type="text" id="address" name="address" value={resumeData.contact.address} onChange={handleInputChange} className={inputClass} placeholder="Ex: Rio de Janeiro, RJ" />
          </div>
        </div>
      </Section>
      
      <Section title="Resumo Profissional">
        <textarea id="summary" name="summary" value={resumeData.summary} onChange={handleInputChange} rows={5} className={inputClass} placeholder="Fale um pouco sobre sua trajetória e objetivos..."></textarea>
      </Section>

      <Section title="Formação Acadêmica">
        <div className="space-y-6">
          {resumeData.education.map((edu, index) => (
            <div key={edu.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg relative space-y-4">
              <button onClick={() => removeEducation(edu.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors">
                <TrashIcon />
              </button>
              <div>
                <label className={labelClass}>Instituição</label>
                <input type="text" value={edu.institution} onChange={(e) => updateEducation(index, 'institution', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Curso/Grau</label>
                <input type="text" value={edu.degree} onChange={(e) => updateEducation(index, 'degree', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Período</label>
                <input type="text" value={edu.period} onChange={(e) => updateEducation(index, 'period', e.target.value)} className={inputClass} placeholder="Ex: 2018 - 2022" />
              </div>
            </div>
          ))}
          <button onClick={addEducation} className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline font-semibold">
            <PlusIcon /> Adicionar Formação
          </button>
        </div>
      </Section>

      <Section title="Experiência Profissional">
        <div className="space-y-6">
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg relative space-y-4">
              <button onClick={() => removeExperience(exp.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors">
                <TrashIcon />
              </button>
              <div>
                <label className={labelClass}>Empresa</label>
                <input type="text" value={exp.company} onChange={(e) => updateExperience(index, 'company', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Cargo</label>
                <input type="text" value={exp.position} onChange={(e) => updateExperience(index, 'position', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Período</label>
                <input type="text" value={exp.period} onChange={(e) => updateExperience(index, 'period', e.target.value)} className={inputClass} placeholder="Ex: Jan 2020 - Dez 2023"/>
              </div>
              <div>
                <label className={labelClass}>Descrição das Atividades</label>
                <textarea value={exp.description} onChange={(e) => updateExperience(index, 'description', e.target.value)} rows={4} className={inputClass}></textarea>
              </div>
            </div>
          ))}
          <button onClick={addExperience} className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:underline font-semibold">
            <PlusIcon /> Adicionar Experiência
          </button>
        </div>
      </Section>

      <Section title="Principais Habilidades">
         <label htmlFor="skills" className={labelClass}>Liste suas habilidades separadas por vírgula</label>
         <input type="text" id="skills" name="skills" value={resumeData.skills} onChange={handleInputChange} className={inputClass} placeholder="Ex: JavaScript, React, Liderança, etc." />
      </Section>
    </div>
  );
};

export default ResumeForm;
