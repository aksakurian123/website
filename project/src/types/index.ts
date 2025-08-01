export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  created_at: string;
}

export interface Contact {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  program_interest: string;
  message: string;
  created_at: string;
}

export interface Program {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
}

export interface AuthFormData {
  email: string;
  password: string;
  fullName?: string;
  phone?: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  programInterest: string;
  message: string;
}