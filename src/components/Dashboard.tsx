import React from 'react';
import { 
  Package, 
  Truck, 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  PlusCircle,
  FileText
} from 'lucide-react';
import { Consignment, Driver, Vehicle, Waybill } from '../types';

interface DashboardProps {
  consignments: Consignment[];
  drivers: Driver[];
  vehicles: Vehicle[];
  waybills: Waybill[];
  setActiveTab: (tab: string) => void;
  onViewConsignment: (id: number) => void;
  onViewWaybill: (waybillNum: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  consignments,
  drivers,
  vehicles,
  waybills,
  setActiveTab,
  onViewConsignment,
  onViewWaybill,
}) => {
  const totalConsignments = consignments.length;
  const inTransitCount = consignments.filter(c => c.current_status === 'In Transit' || c.current_status === 'Dispatched').length;
  const deliveredCount = consignments.filter(c => c.current_status === 'Delivered').length;
  const arrivedCount = consignments.filter(c => c.current_status === 'Arrived').length;
  const registeredCount = consignments.filter(c => c.current_status === 'Registered').length;

  const stats = [
    { title: 'Total Consignments', value: totalConsignments, icon: Package, color: 'bg-blue-500', text: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'In Transit / Dispatched', value: inTransitCount, icon: Truck, color: 'bg-amber-500', text: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Arrived at Terminal', value: arrivedCount, icon: Clock, color: 'bg-purple-500', text: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Successfully Delivered', value: deliveredCount, icon: CheckCircle2, color: 'bg-emerald-500', text: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Active Drivers', value: drivers.length, icon: Users, color: 'bg-indigo-500', text: 'text-indigo-600', bg: 'bg-indigo-50' },
    { title: 'Fleet Vehicles', value: vehicles.length, icon: Truck, color: 'bg-rose-500', text: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="bg-amber-500 text-slate-900 text-xs font-bold px-2.5 py-1 rounded">
            Funtua Garage Administrator
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 tracking-tight">
            Operations & Management Dashboard
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            Samaru Motor Park, Zaria, Kaduna State — Real-time haulage oversight and documentation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('register')}
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-4 py-2.5 rounded-xl text-sm transition shadow flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            New Consignment
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.title}</span>
                <div className="text-3xl font-extrabold text-slate-900">{stat.value}</div>
              </div>
              <div className={`${stat.bg} ${stat.text} p-4 rounded-2xl`}>
                <Icon className="w-7 h-7" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Consignments Ledger */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Consignments Ledger</h2>
            <p className="text-xs text-slate-500">Latest goods registrations and status updates</p>
          </div>
          <button
            onClick={() => setActiveTab('consignments-list')}
            className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1 transition"
          >
            View All Ledger <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <th className="py-3.5 px-6">Tracking Number</th>
                <th className="py-3.5 px-6">Sender / Recipient</th>
                <th className="py-3.5 px-6">Destination</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6">Date</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {consignments.slice(0, 5).map((c) => {
                const waybill = waybills.find(w => w.consignment_id === c.consignment_id);
                return (
                  <tr key={c.consignment_id} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-6 font-mono font-bold text-slate-900">
                      {c.tracking_number}
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-semibold text-slate-900">{c.sender_name}</div>
                      <div className="text-xs text-slate-500">To: {c.recipient_name}</div>
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-800">
                      {c.destination}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block ${
                        c.current_status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : c.current_status === 'Arrived'
                          ? 'bg-blue-100 text-blue-800'
                          : c.current_status === 'In Transit'
                          ? 'bg-purple-100 text-purple-800'
                          : c.current_status === 'Dispatched'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-800'
                      }`}>
                        {c.current_status}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-slate-500">
                      {new Date(c.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => onViewConsignment(c.consignment_id)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                      >
                        View
                      </button>
                      {waybill && (
                        <button
                          onClick={() => onViewWaybill(waybill.waybill_number)}
                          className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                          title="Print Waybill"
                        >
                          Waybill
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
