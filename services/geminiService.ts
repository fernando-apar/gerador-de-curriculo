
import { GoogleGenAI } from "@google/genai";
import { ResumeData } from '../types';

export const generateResumeHtml = async (data: ResumeData): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const educationItems = data.education.map(edu => 
    `- Instituição: ${edu.institution}\n- Curso: ${edu.degree}\n- Período: ${edu.period}`
  ).join('\n');

  const experienceItems = data.experience.map(exp => 
    `- Empresa: ${exp.company}\n- Cargo: ${exp.position}\n- Período: ${exp.period}\n- Descrição: ${exp.description}`
  ).join('\n\n');

  const prompt = `
Você é um designer e desenvolvedor front-end especialista em criar currículos profissionais, modernos e visualmente agradáveis.

Gere um arquivo HTML único e auto-contido para um currículo com os dados fornecidos abaixo.

# REQUISITOS:
1.  **Estrutura HTML**: Use HTML5 semântico (ex: <header>, <section>, <article>, <h2>, <h3>, <p>, <ul>, <li>). O documento deve ter um <head> com <meta charset="UTF-8">, <meta name="viewport" content="width=device-width, initial-scale=1.0"> e um <title> apropriado.
2.  **Estilização CSS**:
    *   Todo o CSS DEVE estar dentro de uma única tag <style> no <head> do HTML. Não use folhas de estilo externas nem atributos 'style' nos elementos.
    *   Use uma fonte profissional e legível, como 'Inter' ou 'Lato' do Google Fonts (@import no topo do <style>). A fonte padrão deve ser sans-serif.
    *   Use uma paleta de cores limpa e profissional. Ex: texto em cinza escuro (#333), uma cor de destaque sutil para títulos (#2563eb), e fundo branco.
    *   Garanta espaçamento adequado (margins, paddings) para ótima legibilidade. Um layout de coluna única é preferível para compatibilidade.
    *   O design deve ser responsivo e otimizado para impressão (A4). Use regras '@media print' para remover sombras, garantir que o texto seja preto e o fundo branco.
3.  **Layout do Conteúdo**:
    *   **Cabeçalho**: Nome completo em destaque (fonte grande, negrito). Abaixo, a profissão e as informações de contato (telefone, e-mail, endereço) de forma organizada.
    *   **Seções**: Crie seções distintas com títulos claros (<h2>) para: "Resumo Profissional", "Experiência Profissional", "Formação Acadêmica" e "Principais Habilidades". Use uma borda inferior nos títulos das seções para separá-las visualmente.
    *   **Experiência**: Para cada item, destaque o cargo e a empresa. Liste o período e a descrição.
    *   **Formação**: Para cada item, liste o curso, instituição e período.
    *   **Habilidades**: Exiba as habilidades como uma lista separada por vírgulas.
4.  **SAÍDA FINAL**: A saída deve ser APENAS o código HTML completo, começando com <!DOCTYPE html> e terminando com </html>. Não inclua NENHUMA explicação, comentário ou blocos de código markdown (\`\`\`) ao redor do HTML.

# DADOS DO CURRÍCULO
- Nome Completo: ${data.fullName}
- Profissão: ${data.profession}
- Resumo: ${data.summary}
- Contato:
  - Telefone: ${data.contact.phone}
  - E-mail: ${data.contact.email}
  - Endereço: ${data.contact.address}
- Habilidades: ${data.skills}
- Formação Acadêmica:
${educationItems}
- Experiência Profissional:
${experienceItems}
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate HTML from Gemini API.");
  }
};
