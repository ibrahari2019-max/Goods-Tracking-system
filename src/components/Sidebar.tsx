import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  FileText, 
  Truck, 
  Users, 
  ClipboardCheck, 
  BarChart3,
  Search
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  unreadCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'consignments-list', label: 'Consignment Ledger', icon: Package },
    { id: 'register', label: 'Register Consignment', icon: PlusCircle },
    { id: 'waybills', label: 'Waybills Management', icon: FileText },
    { id: 'delivery', label: 'Delivery & Milestones', icon: ClipboardCheck },
    { id: 'drivers', label: 'Driver Roster', icon: Users },
    { id: 'vehicles', label: 'Vehicle Fleet', icon: Truck },
    { id: 'reports', label: 'Reports & Audit Logs', icon: BarChart3 },
    { id: 'tracking', label: 'Public Tracking Portal', icon: Search },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex-shrink-0 border-r border-slate-800 p-4 space-y-1">
      <div className="text-xs font-semibold text-slate-500 uppercase px-3 py-2 tracking-wider">
        Management Navigation
      </div>
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
              isActive
                ? 'bg-amber-500 text-slate-900 font-semibold shadow'
                : 'hover:bg-slate-800 hover:text-white text-slate-300'
            }`}
          >
            <Icon className={`w-4 h-4 ${isActive ? 'text-slate-900' : 'text-amber-500'}`} />
            <span>{item.label}</span>
          </button>
        );
      })}

      <div className="pt-6 mt-6 border-t border-slate-800 px-3">
        <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/50 text-xs space-y-1">
          <div className="font-semibold text-amber-400">Funtua Garage Hub</div>
          <p className="text-slate-400">Samaru Motor Park, Zaria, Kaduna State</p>
          <div className="text-[10px] text-slate-500 pt-1">Goods Tracking System v1.0</div>
        </div>
      </div>
    </aside>
  );
};
