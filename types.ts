export interface Patient {
  id: string;
  fullName: string;
  address: string;
  birthDate: string;
  phone: string;
  email: string;
  notes: string;
  photoUrl?: string;
  createdAt: string;
}

export type ProcedureType = 
  | 'Botox' 
  | 'Microvasos' 
  | 'Fios' 
  | 'Harmonizacao' 
  | 'Limpeza de Pele' 
  | 'Outro';

export interface Appointment {
  id: string;
  patientId: string;
  date: string; // ISO string
  procedure: ProcedureType;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  notes?: string;
}

export interface Anamnesis {
  id: string;
  patientId: string;
  type: 'Corporal' | 'Facial' | 'Microvasos';
  date: string;
  answers: Record<string, string | boolean>;
}

export interface Payment {
  id: string;
  patientId: string;
  appointmentId?: string;
  amount: number;
  date: string;
  method: 'Credit Card' | 'Debit Card' | 'Cash' | 'Pix';
  status: 'Paid' | 'Pending';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface AnalysisResult {
  imageUrl: string;
  analysis: string;
  timestamp: Date;
}
