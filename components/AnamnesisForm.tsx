import React, { useState } from 'react';
import { Patient, Anamnesis } from '../types';

interface AnamnesisFormProps {
  patients: Patient[];
  onSave: (data: Omit<Anamnesis, 'id'>) => void;
}

const QUESTIONS = {
  Corporal: [
    "Pratica atividade física?",
    "Ingestão de água diária (litros)?",
    "Possui varizes ou microvasos?",
    "Histórico de cirurgias plásticas?",
    "Uso de anticoncepcional?"
  ],
  Facial: [
    "Usa protetor solar diariamente?",
    "Fuma?",
    "Já fez aplicação de Botox?",
    "Tem alergia a algum cosmético?",
    "Possui melasma ou manchas?"
  ],
  Microvasos: [
    "Sente dores nas pernas?",
    "Fica muito tempo em pé/sentado?",
    "Histórico de trombose na família?",
    "Usa meias de compressão?",
    "Já fez escleroterapia?"
  ]
};

export const AnamnesisForm: React.FC<AnamnesisFormProps> = ({ patients, onSave }) => {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [type, setType] = useState<'Corporal' | 'Facial' | 'Microvasos'>('Facial');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const handleAnswerChange = (question: string, value: string) => {
    setAnswers(prev => ({ ...prev, [question]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    
    onSave({
      patientId: selectedPatient,
      type,
      date: new Date().toISOString(),
      answers
    });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setAnswers({});
      setSelectedPatient('');
    }, 3000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Ficha de Anamnese</h2>
      
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
        {saved ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-500 mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800">Ficha Salva com Sucesso!</h3>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Paciente</label>
                <select
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none bg-white"
                  value={selectedPatient}
                  onChange={(e) => setSelectedPatient(e.target.value)}
                >
                  <option value="">Selecione...</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.fullName}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Tipo de Ficha</label>
                <div className="flex bg-slate-100 rounded-lg p-1">
                  {(['Facial', 'Corporal', 'Microvasos'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-all ${
                        type === t 
                          ? 'bg-white text-rose-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Questionário {type}</h3>
              <div className="space-y-4">
                {QUESTIONS[type].map((question, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <label className="block text-sm font-medium text-slate-800 mb-2">{question}</label>
                    <textarea
                      required
                      className="w-full px-3 py-2 rounded-md border border-slate-200 focus:border-rose-400 focus:ring-1 focus:ring-rose-400 outline-none bg-white"
                      rows={2}
                      value={answers[question] || ''}
                      onChange={(e) => handleAnswerChange(question, e.target.value)}
                      placeholder="Resposta..."
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="bg-rose-500 hover:bg-rose-600 text-white font-medium px-8 py-3 rounded-xl shadow-sm transition-colors"
              >
                Salvar Ficha
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
