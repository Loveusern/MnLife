
import React, { useState } from 'react';
import AdminSidebar from './components/AdminSidebar';
import Dashboard from './pages/Dashboard';
import UserList from './pages/UserList';

interface AdminAppProps {
  onLogout: () => void;
}

const AdminApp: React.FC<AdminAppProps> = ({ onLogout }) => {
  const [activePage, setActivePage] = useState('DASHBOARD');

  const renderPage = () => {
    switch(activePage) {
      case 'DASHBOARD': return <Dashboard />;
      case 'USERS': return <UserList />;
      case 'WITHDRAWALS': return <div className="p-10 text-center text-slate-500">Withdrawals Module Coming Soon</div>;
      case 'SETTINGS': return <div className="p-10 text-center text-slate-500">Settings Module Coming Soon</div>;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-black text-white galaxy-bg">
      <AdminSidebar 
        activePage={activePage} 
        onNavigate={setActivePage} 
        onLogout={onLogout} 
      />
      <div className="flex-1 overflow-hidden relative">
        <div className="absolute inset-0 overflow-y-auto">
          {renderPage()}
        </div>
      </div>
    </div>
  );
};

export default AdminApp;
