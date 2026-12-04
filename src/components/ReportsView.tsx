import React, { useState } from 'react';
import { BarChart3, Printer, Package, Truck, CheckCircle2, Calendar } from 'lucide-react';
import { Consignment, Driver, Vehicle } from '../types';

interface ReportsViewProps {
  consignments: Consignment[];
  drivers: Driver[];
  vehicles: Vehicle[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  consignments,
  drivers,
  vehicles,
}) => {
  const [destinationFilter, setDestinationFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = consignments.filter(c => {
    const matchDest = destinationFilter === 'All' || c.destination === destinationFilter;
    const matchStatus = statusFilter === 'All' || c.current_status === statusFilter;
    return matchDest && matchStatus;
  });

  const destinations = Array.from(new Set(consignments.map(c => c.destination)));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="no-print bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-amber-100 text-amber-800 p-2.5 rounded-xl">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Statistical Reports & Audit Logs</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Funtua Garage performance metrics, consignment summaries, and haulage logs.
            </p>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition shadow flex items-center gap-2"
        >
          <Printer className="w-4 h-4 text-amber-400" /> Print Summary Report
        </button>
      </div>

      {/* Filter controls */}
      <div className="no-print bg-white rounded-2xl p-4 shadow-sm border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Filter by Destination</label>
          <select
            value={destinationFilter}
            onChange={(e) => setDestinationFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm"
          >
            <option value="All">All Destinations</option>
            {destinations.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Filter by Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm"
          >
            <option value="All">All Statuses</option>
            <option value="Registered">Registered</option>
            <option value="Dispatched">Dispatched</option>
            <option value="In Transit">In Transit</option>
            <option value="Arrived">Arrived</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Printable Report Document */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-300 p-8 sm:p-12 print-container space-y-6">
        <div className="border-b-2 border-slate-900 pb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900">FUNTUA GARAGE MANAGEMENT REPORT</h2>
            <p className="text-xs text-slate-600 font-medium">Samaru Motor Park, Zaria — Operations & Consignment Summary</p>
          </div>
          <div className="text-right text-xs font-mono text-slate-500">
            Generated: {new Date().toLocaleString()}
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Filtered Records</span>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{filtered.length}</div>
          </div>
          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
            <span className="text-[11px] font-bold text-emerald-700 uppercase">Delivered</span>
            <div className="text-2xl font-extrabold text-emerald-900 mt-1">
              {filtered.filter(c => c.current_status === 'Delivered').length}
            </div>
          </div>
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
            <span className="text-[11px] font-bold text-amber-700 uppercase">In Transit / Active</span>
            <div className="text-2xl font-extrabold text-amber-900 mt-1">
              {filtered.filter(c => c.current_status === 'In Transit' || c.current_status === 'Dispatched').length}
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
            <span className="text-[11px] font-bold text-blue-700 uppercase">Registered / Arrived</span>
            <div className="text-2xl font-extrabold text-blue-900 mt-1">
              {filtered.filter(c => c.current_status === 'Registered' || c.current_status === 'Arrived').length}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Consignment Audit Table</h3>
          <table className="w-full text-left border-collapse border border-slate-300 text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold uppercase">
                <th className="border border-slate-300 p-2.5">Tracking #</th>
                <th className="border border-slate-300 p-2.5">Sender</th>
                <th className="border border-slate-300 p-2.5">Recipient</th>
                <th className="border border-slate-300 p-2.5">Destination</th>
                <th className="border border-slate-300 p-2.5">Goods Description</th>
                <th className="border border-slate-300 p-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.consignment_id} className="hover:bg-slate-50">
                  <td className="border border-slate-300 p-2.5 font-mono font-bold text-slate-900">{c.tracking_number}</td>
                  <td className="border border-slate-300 p-2.5">{c.sender_name}</td>
                  <td className="border border-slate-300 p-2.5">{c.recipient_name}</td>
                  <td className="border border-slate-300 p-2.5 font-semibold">{c.destination}</td>
                  <td className="border border-slate-300 p-2.5 text-slate-600">{c.goods_description}</td>
                  <td className="border border-slate-300 p-2.5 font-bold uppercase text-[10px] text-slate-800">{c.current_status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
