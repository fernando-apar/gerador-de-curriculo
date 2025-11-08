
export interface Contact {
  phone: string;
  email: string;
  address: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
}

export interface ResumeData {
  fullName: string;
  profession: string;
  summary: string;
  contact: Contact;
  education: Education[];
  experience: Experience[];
  skills: string;
}
