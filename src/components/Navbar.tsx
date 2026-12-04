import React from 'react';
import { Truck, Shield, LogIn, LogOut, Search, LayoutDashboard } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentUser: User | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onOpenLogin,
  onLogout,
  activeTab,
  setActiveTab,
}) => {
  return (
    <header className="bg-slate-900 text-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('tracking')}>
            <div className="bg-amber-500 p-2 rounded-lg text-slate-900 font-bold shadow-inner flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-lg tracking-wide flex items-center gap-2">
                FUNTUA GARAGE <span className="text-xs bg-amber-500 text-slate-900 font-semibold px-2 py-0.5 rounded">Samaru, Zaria</span>
              </div>
              <p className="text-xs text-slate-400">Goods Tracking & Transportation Management System</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveTab('tracking')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1.5 ${
                activeTab === 'tracking'
                  ? 'bg-slate-800 text-amber-400 shadow'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" />
              Public Tracking
            </button>

            {currentUser ? (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition flex items-center gap-1.5 ${
                    activeTab !== 'tracking'
                      ? 'bg-slate-800 text-amber-400 shadow'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Admin Portal
                </button>
                <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-md border border-slate-700 text-xs text-slate-300">
                  <Shield className="w-3.5 h-3.5 text-amber-400" />
                  <span>{currentUser.full_name}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-xs font-medium transition flex items-center gap-1"
                  title="Sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <button
                onClick={onOpenLogin}
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-4 py-2 rounded-md text-sm font-semibold transition flex items-center gap-1.5 shadow"
              >
                <LogIn className="w-4 h-4" />
                Staff Login
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
