import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PatientList } from './components/PatientList';
import { PatientForm } from './components/PatientForm';
import { AppointmentCalendar } from './components/AppointmentCalendar';
import { AnamnesisForm } from './components/AnamnesisForm';
import { Financials } from './components/Financials';
import { AIChat } from './components/AIChat';
import { ImageAnalysis } from './components/ImageAnalysis';
import { Patient, Appointment, Payment, Anamnesis } from './types';
import { INITIAL_PATIENTS, INITIAL_APPOINTMENTS, INITIAL_PAYMENTS } from './constants';
import { Activity, Users, Calendar, DollarSign } from 'lucide-react';

// Simple Dashboard Component
const Dashboard: React.FC<{
  patients: Patient[], 
  appointments: Appointment[], 
  payments: Payment[]
}> = ({ patients, appointments, payments }) => {
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const scheduledApts = appointments.filter(a => a.status === 'Scheduled').length;
  
  return (
    <div className="space-y-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Bem-vindo à EstéticaPro</h1>
        <p className="text-slate-500 mt-2">Visão geral da sua clínica hoje.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Pacientes</p>
              <h3 className="text-2xl font-bold text-slate-800">{patients.length}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-rose-100 text-rose-600 rounded-lg">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Agendados</p>
              <h3 className="text-2xl font-bold text-slate-800">{scheduledApts}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Faturamento</p>
              <h3 className="text-2xl font-bold text-slate-800">R$ {totalRevenue.toLocaleString('pt-BR', {compactDisplay: 'short', notation: 'compact'})}</h3>
            </div>
          </div>
        </div>
        
         <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-6 rounded-xl shadow-md text-white">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-sm text-rose-100 font-medium">Status</p>
              <h3 className="text-xl font-bold">Online</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Acesso Rápido</h3>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#/calendar" className="px-6 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-700 font-medium transition-colors border border-slate-200">
            Ver Agenda
          </a>
          <a href="#/ai-chat" className="px-6 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-700 font-medium transition-colors border border-slate-200">
            Falar com IA
          </a>
          <a href="#/image-analysis" className="px-6 py-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-slate-700 font-medium transition-colors border border-slate-200">
            Analisar Imagem
          </a>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  // Mock Database State
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);
  const [anamnesisRecords, setAnamnesisRecords] = useState<Anamnesis[]>([]);

  // View States for Patient Section
  const [isEditingPatient, setIsEditingPatient] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | undefined>(undefined);

  const handleAddPatient = (data: Omit<Patient, 'id' | 'createdAt'>) => {
    const newPatient: Patient = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setPatients([...patients, newPatient]);
    setIsEditingPatient(false);
    setSelectedPatient(undefined);
  };

  const handleUpdatePatient = (data: Omit<Patient, 'id' | 'createdAt'>) => {
    if (!selectedPatient) return;
    const updated = { ...selectedPatient, ...data };
    setPatients(patients.map(p => p.id === selectedPatient.id ? updated : p));
    setIsEditingPatient(false);
    setSelectedPatient(undefined);
  };

  const handleAddAppointment = (data: Omit<Appointment, 'id'>) => {
    const newApt: Appointment = {
      ...data,
      id: Math.random().toString(36).substr(2, 9)
    };
    setAppointments([...appointments, newApt]);
  };

  const handleUpdateStatus = (id: string, status: Appointment['status']) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
  };

  const handleAddPayment = (data: Omit<Payment, 'id'>) => {
    const newPayment: Payment = {
      ...data,
      id: Math.random().toString(36).substr(2, 9)
    };
    setPayments([...payments, newPayment]);
  };

  const handleSaveAnamnesis = (data: Omit<Anamnesis, 'id'>) => {
    const newRecord: Anamnesis = {
      ...data,
      id: Math.random().toString(36).substr(2, 9)
    };
    setAnamnesisRecords([...anamnesisRecords, newRecord]);
  };

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard patients={patients} appointments={appointments} payments={payments} />} />
          
          <Route path="/patients" element={
            isEditingPatient ? (
              <PatientForm 
                initialData={selectedPatient}
                onSave={selectedPatient ? handleUpdatePatient : handleAddPatient}
                onCancel={() => { setIsEditingPatient(false); setSelectedPatient(undefined); }}
              />
            ) : (
              <PatientList 
                patients={patients} 
                onAddPatient={() => setIsEditingPatient(true)}
                onSelectPatient={(p) => { setSelectedPatient(p); setIsEditingPatient(true); }}
              />
            )
          } />

          <Route path="/calendar" element={
            <AppointmentCalendar 
              appointments={appointments}
              patients={patients}
              onAddAppointment={handleAddAppointment}
              onUpdateStatus={handleUpdateStatus}
            />
          } />

          <Route path="/anamnesis" element={
            <AnamnesisForm 
              patients={patients}
              onSave={handleSaveAnamnesis}
            />
          } />

          <Route path="/financial" element={
            <Financials 
              payments={payments}
              patients={patients}
              onAddPayment={handleAddPayment}
            />
          } />

          <Route path="/ai-chat" element={<AIChat />} />
          <Route path="/image-analysis" element={<ImageAnalysis />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
