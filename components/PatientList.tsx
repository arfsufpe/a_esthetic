import React, { useState } from 'react';
import { Search, Plus, User, Phone, MapPin } from 'lucide-react';
import { Patient } from '../types';

interface PatientListProps {
  patients: Patient[];
  onAddPatient: () => void;
  onSelectPatient: (patient: Patient) => void;
}

export const PatientList: React.FC<PatientListProps> = ({ patients, onAddPatient, onSelectPatient }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = patients.filter(p => 
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Pacientes</h2>
        <button 
          onClick={onAddPatient}
          className="flex items-center space-x-2 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Novo Paciente</span>
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text"
          placeholder="Buscar por nome, email ou telefone..."
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPatients.map(patient => (
          <div 
            key={patient.id}
            onClick={() => onSelectPatient(patient)}
            className="bg-white p-5 rounded-xl border border-slate-200 hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="flex items-center space-x-4 mb-3">
              <div className="h-12 w-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 font-bold text-lg group-hover:bg-rose-500 group-hover:text-white transition-colors">
                {patient.fullName.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">{patient.fullName}</h3>
                <span className="text-xs text-slate-500">ID: {patient.id.slice(0, 8)}</span>
              </div>
            </div>
            <div className="space-y-2 text-sm text-slate-600">
              <div className="flex items-center space-x-2">
                <Phone size={14} className="text-slate-400" />
                <span>{patient.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={14} className="text-slate-400" />
                <span className="truncate">{patient.address}</span>
              </div>
            </div>
          </div>
        ))}
        {filteredPatients.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-400">
            Nenhum paciente encontrado.
          </div>
        )}
      </div>
    </div>
  );
};
