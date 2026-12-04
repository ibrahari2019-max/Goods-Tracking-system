import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  PlusCircle, 
  Printer, 
  Trash2, 
  Edit, 
  Eye,
  MapPin,
  Calendar
} from 'lucide-react';
import { Consignment, Waybill, ConsignmentStatus } from '../types';

interface ConsignmentsListProps {
  consignments: Consignment[];
  waybills: Waybill[];
  setActiveTab: (tab: string) => void;
  onViewConsignment: (id: number) => void;
  onEditConsignment: (id: number) => void;
  onDeleteConsignment: (id: number) => void;
  onViewWaybill: (waybillNum: string) => void;
}

export const ConsignmentsList: React.FC<ConsignmentsListProps> = ({
  consignments,
  waybills,
  setActiveTab,
  onViewConsignment,
  onEditConsignment,
  onDeleteConsignment,
  onViewWaybill,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [destinationFilter, setDestinationFilter] = useState<string>('All');

  const destinations = Array.from(new Set(consignments.map(c => c.destination)));

  const filteredConsignments = consignments.filter(c => {
    const matchesSearch = 
      c.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.sender_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.recipient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.goods_description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || c.current_status === statusFilter;
    const matchesDestination = destinationFilter === 'All' || c.destination === destinationFilter;

    return matchesSearch && matchesStatus && matchesDestination;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header & Actions */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="bg-amber-100 text-amber-800 p-2 rounded-lg">
              <Package className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Consignments Ledger</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Complete registry of all registered goods and transport waybills at Funtua Garage, Samaru, Zaria.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('register')}
          className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-4 py-2.5 rounded-xl text-sm transition shadow flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          Register New Consignment
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tracking, sender, recipient..."
            className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider shrink-0">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="All">All Statuses</option>
            <option value="Registered">Registered</option>
            <option value="Dispatched">Dispatched</option>
            <option value="In Transit">In Transit</option>
            <option value="Arrived">Arrived</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider shrink-0">Destination:</span>
          <select
            value={destinationFilter}
            onChange={(e) => setDestinationFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="All">All Destinations</option>
            {destinations.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Consignments Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <th className="py-3.5 px-6">Tracking #</th>
                <th className="py-3.5 px-6">Sender & Recipient</th>
                <th className="py-3.5 px-6">Goods Description</th>
                <th className="py-3.5 px-6">Destination</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredConsignments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-500">
                    No consignments found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredConsignments.map((c) => {
                  const waybill = waybills.find(w => w.consignment_id === c.consignment_id);
                  return (
                    <tr key={c.consignment_id} className="hover:bg-slate-50/80 transition">
                      <td className="py-4 px-6 font-mono font-bold text-slate-900">
                        {c.tracking_number}
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-bold text-slate-900">{c.sender_name}</div>
                        <div className="text-xs text-slate-500">To: {c.recipient_name}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-medium text-slate-800 line-clamp-1">{c.goods_description}</div>
                        <div className="text-xs text-slate-400 font-mono">Qty: {c.quantity} | {c.goods_category || 'General'}</div>
                      </td>
                      <td className="py-4 px-6 font-semibold text-slate-800">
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
                      <td className="py-4 px-6 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => onViewConsignment(c.consignment_id)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-800 p-2 rounded-lg text-xs font-semibold transition"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEditConsignment(c.consignment_id)}
                          className="bg-blue-100 hover:bg-blue-200 text-blue-800 p-2 rounded-lg text-xs font-semibold transition"
                          title="Edit Consignment"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        {waybill && (
                          <button
                            onClick={() => onViewWaybill(waybill.waybill_number)}
                            className="bg-amber-100 hover:bg-amber-200 text-amber-900 p-2 rounded-lg text-xs font-semibold transition"
                            title="Print Waybill"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteConsignment(c.consignment_id)}
                          className="bg-red-100 hover:bg-red-200 text-red-800 p-2 rounded-lg text-xs font-semibold transition"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
