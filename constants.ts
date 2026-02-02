import { Patient, Appointment, Payment } from './types';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: '1',
    fullName: 'Ana Silva',
    address: 'Rua das Flores, 123',
    birthDate: '1985-04-12',
    phone: '(11) 98765-4321',
    email: 'ana.silva@email.com',
    notes: 'Alergia a iodo.',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    fullName: 'Carlos Oliveira',
    address: 'Av. Paulista, 1000',
    birthDate: '1990-08-22',
    phone: '(11) 91234-5678',
    email: 'carlos.o@email.com',
    notes: '',
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: '101',
    patientId: '1',
    date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
    procedure: 'Botox',
    status: 'Scheduled',
    notes: 'Retorno para avaliação.'
  }
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    id: '201',
    patientId: '1',
    appointmentId: '101',
    amount: 1200.00,
    date: new Date().toISOString(),
    method: 'Credit Card',
    status: 'Paid'
  }
];

export const PROCEDURE_OPTIONS = [
  'Botox',
  'Microvasos',
  'Fios',
  'Harmonizacao',
  'Limpeza de Pele',
  'Outro'
];
