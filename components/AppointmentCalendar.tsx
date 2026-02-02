import React, { useState } from 'react';
import { Appointment, Patient, ProcedureType } from '../types';
import { PROCEDURE_OPTIONS } from '../constants';
import { Plus, X, Calendar as CalendarIcon, Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface AppointmentCalendarProps {
  appointments: Appointment[];
  patients: Patient[];
  onAddAppointment: (apt: Omit<Appointment, 'id'>) => void;
  onUpdateStatus: (id: string, status: 'Scheduled' | 'Completed' | 'Cancelled') => void;
}

export const AppointmentCalendar: React.FC<AppointmentCalendarProps> = ({ 
  appointments, 
  patients, 
  onAddAppointment,
  onUpdateStatus 
}) => {
  const [showModal, setShowModal] = useState(false);
  const [newApt, setNewApt] = useState({
    patientId: '',
    date: '',
    time: '',
    procedure: 'Botox' as ProcedureType,
    notes: ''
  });

  // Sort appointments by date
  const sortedAppointments = [...appointments].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const getPatientName = (id: string) => patients.find(p => p.id === id)?.fullName || 'Desconhecido';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dateTime = new Date(`${newApt.date}T${newApt.time}`).toISOString();
    onAddAppointment({
      patientId: newApt.patientId,
      date: dateTime,
      procedure: newApt.procedure,
      status: 'Scheduled',
      notes: newApt.notes
    });
    setShowModal(false);
    setNewApt({ patientId: '', date: '', time: '', procedure: 'Botox', notes: '' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Agenda</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Novo Agendamento</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Data & Hora</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Paciente</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Procedimento</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Status</th>
                <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedAppointments.map((apt) => {
                const dateObj = new Date(apt.date);
                return (
                  <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-800">
                          {dateObj.toLocaleDateString('pt-BR')}
                        </span>
                        <span className="text-sm text-slate-500 flex items-center mt-1">
                          <Clock size={12} className="mr-1" />
                          {dateObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-800">{getPatientName(apt.patientId)}</td>
                    <td className="px-6 py-4">
                      <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-100">
                        {apt.procedure}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(apt.status)}`}>
                        {apt.status === 'Completed' && <CheckCircle size={12} className="mr-1" />}
                        {apt.status === 'Cancelled' && <X size={12} className="mr-1" />}
                        {apt.status === 'Scheduled' && <CalendarIcon size={12} className="mr-1" />}
                        {apt.status === 'Scheduled' ? 'Agendado' : apt.status === 'Completed' ? 'Concluído' : 'Cancelado'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {apt.status === 'Scheduled' && (
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => onUpdateStatus(apt.id, 'Completed')}
                            className="p-1 text-green-600 hover:bg-green-50 rounded"
                            title="Concluir"
                          >
                            <CheckCircle size={18} />
                          </button>
                          <button 
                            onClick={() => onUpdateStatus(apt.id, 'Cancelled')}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                            title="Cancelar"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
              {sortedAppointments.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    Nenhum agendamento encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-800">Novo Agendamento</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Paciente</label>
                <select 
                  required
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none"
                  value={newApt.patientId}
                  onChange={(e) => setNewApt({...newApt, patientId: e.target.value})}
                >
                  <option value="">Selecione um paciente</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.fullName}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Data</label>
                  <input 
                    required
                    type="date"
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none"
                    value={newApt.date}
                    onChange={(e) => setNewApt({...newApt, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Hora</label>
                  <input 
                    required
                    type="time"
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none"
                    value={newApt.time}
                    onChange={(e) => setNewApt({...newApt, time: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Procedimento</label>
                <select 
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none"
                  value={newApt.procedure}
                  onChange={(e) => setNewApt({...newApt, procedure: e.target.value as ProcedureType})}
                >
                  {PROCEDURE_OPTIONS.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Notas</label>
                <textarea 
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none resize-none"
                  rows={3}
                  value={newApt.notes}
                  onChange={(e) => setNewApt({...newApt, notes: e.target.value})}
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white font-medium py-2.5 rounded-lg transition-colors"
                >
                  Agendar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
