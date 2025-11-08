
import { ResumeData } from './types';

export const initialResumeData: ResumeData = {
  fullName: 'Ana Silva',
  profession: 'Desenvolvedora Full-Stack',
  summary: 'Desenvolvedora de software com 5 anos de experiência em criar aplicações web robustas e escaláveis. Apaixonada por tecnologia e por resolver problemas complexos com código limpo e eficiente. Procuro oportunidades para contribuir em projetos inovadores e continuar meu desenvolvimento profissional.',
  contact: {
    phone: '(11) 98765-4321',
    email: 'ana.silva@email.com',
    address: 'São Paulo, SP',
  },
  education: [
    {
      id: 'edu1',
      institution: 'Universidade de São Paulo (USP)',
      degree: 'Bacharelado em Ciência da Computação',
      period: '2015 - 2019',
    },
  ],
  experience: [
    {
      id: 'exp1',
      company: 'Tech Solutions Inc.',
      position: 'Desenvolvedora Full-Stack',
      period: '2020 - Atualmente',
      description: 'Desenvolvimento e manutenção de aplicações web utilizando React, Node.js, e PostgreSQL. Colaboração em equipes ágeis para entregar funcionalidades de alto impacto. Responsável pela arquitetura de novos micro-serviços.',
    },
  ],
  skills: 'React, Node.js, TypeScript, Python, Docker, AWS, SQL, Git',
};
