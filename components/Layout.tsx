import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  FileText, 
  MessageSquare, 
  Camera, 
  Menu, 
  X,
  Activity
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navItems = [
    { to: '/', icon: <Activity size={20} />, label: 'Dashboard' },
    { to: '/patients', icon: <Users size={20} />, label: 'Pacientes' },
    { to: '/calendar', icon: <Calendar size={20} />, label: 'Agenda' },
    { to: '/anamnesis', icon: <FileText size={20} />, label: 'Anamneses' },
    { to: '/financial', icon: <DollarSign size={20} />, label: 'Financeiro' },
    { to: '/ai-chat', icon: <MessageSquare size={20} />, label: 'Assistente IA' },
    { to: '/image-analysis', icon: <Camera size={20} />, label: 'Análise Facial' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center space-x-2 text-rose-500 font-bold text-xl">
            <Activity />
            <span>EstéticaPro</span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-slate-500 hover:text-rose-500">
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive 
                    ? 'bg-rose-50 text-rose-600 font-medium' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center p-4 bg-white border-b border-slate-200 shadow-sm">
          <button onClick={toggleSidebar} className="text-slate-500 mr-4">
            <Menu size={24} />
          </button>
          <span className="font-bold text-lg text-slate-800">EstéticaPro</span>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
