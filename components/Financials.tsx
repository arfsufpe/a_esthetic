import React, { useState } from 'react';
import { Payment, Patient, ProcedureType } from '../types';
import { PROCEDURE_OPTIONS } from '../constants';
import { Plus, DollarSign, TrendingUp, CreditCard } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface FinancialsProps {
  payments: Payment[];
  patients: Patient[];
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
}

export const Financials: React.FC<FinancialsProps> = ({ payments, patients, onAddPayment }) => {
  const [showModal, setShowModal] = useState(false);
  const [newPayment, setNewPayment] = useState({
    patientId: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    method: 'Credit Card' as Payment['method'],
    status: 'Paid' as Payment['status']
  });

  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const averageTicket = payments.length > 0 ? totalRevenue / payments.length : 0;

  // Prepare data for chart (Revenue by Month)
  const chartData = payments.reduce((acc, curr) => {
    const month = new Date(curr.date).toLocaleDateString('pt-BR', { month: 'short' });
    const existing = acc.find(d => d.name === month);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: month, value: curr.amount });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddPayment({
      patientId: newPayment.patientId,
      amount: parseFloat(newPayment.amount),
      date: new Date(newPayment.date).toISOString(),
      method: newPayment.method,
      status: newPayment.status
    });
    setShowModal(false);
    setNewPayment({
      patientId: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      method: 'Credit Card',
      status: 'Paid'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Financeiro</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
        >
          <Plus size={18} />
          <span>Registrar Pagamento</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-medium">Receita Total</h3>
            <div className="p-2 bg-green-100 rounded-lg text-green-600">
              <DollarSign size={20} />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">R$ {totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-medium">Ticket Médio</h3>
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
              <TrendingUp size={20} />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">R$ {averageTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-medium">Pagamentos</h3>
            <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
              <CreditCard size={20} />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">{payments.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">Transações Recentes</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase">Data</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase">Paciente</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase">Método</th>
                  <th className="px-6 py-3 text-xs font-medium text-slate-500 uppercase text-right">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payments.slice().reverse().map(payment => (
                  <tr key={payment.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(payment.date).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-800">
                      {patients.find(p => p.id === payment.patientId)?.fullName || 'Desconhecido'}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{payment.method}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-800 text-right">
                      R$ {payment.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h3 className="font-bold text-slate-800 mb-6">Receita Mensal</h3>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#f43f5e" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

       {/* Modal */}
       {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Novo Pagamento</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Paciente</label>
                <select
                  required
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none"
                  value={newPayment.patientId}
                  onChange={(e) => setNewPayment({ ...newPayment, patientId: e.target.value })}
                >
                  <option value="">Selecione...</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.fullName}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Valor (R$)</label>
                <input
                  required
                  type="number"
                  step="0.01"
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none"
                  value={newPayment.amount}
                  onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Data</label>
                <input
                  required
                  type="date"
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none"
                  value={newPayment.date}
                  onChange={(e) => setNewPayment({ ...newPayment, date: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Método</label>
                <select
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-rose-500 outline-none"
                  value={newPayment.method}
                  onChange={(e) => setNewPayment({ ...newPayment, method: e.target.value as Payment['method'] })}
                >
                  <option value="Credit Card">Cartão de Crédito</option>
                  <option value="Debit Card">Cartão de Débito</option>
                  <option value="Cash">Dinheiro</option>
                  <option value="Pix">Pix</option>
                </select>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-lg"
                >
                  Confirmar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
