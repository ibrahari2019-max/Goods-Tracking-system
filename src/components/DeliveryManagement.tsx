import React, { useState } from 'react';
import { ClipboardCheck, Truck, CheckCircle2, Clock, MapPin, User, AlertCircle } from 'lucide-react';
import { Consignment, DeliveryStatusHistory, DeliveryConfirmation, User as UserType, ConsignmentStatus } from '../types';

interface DeliveryManagementProps {
  consignments: Consignment[];
  currentUser: UserType | null;
  onUpdateStatus: (consignmentId: number, newStatus: ConsignmentStatus, remarks: string) => void;
  onConfirmDelivery: (consignmentId: number, receivedBy: string, remarks: string) => void;
}

const STATUSES: ConsignmentStatus[] = ['Registered', 'Dispatched', 'In Transit', 'Arrived', 'Delivered'];

export const DeliveryManagement: React.FC<DeliveryManagementProps> = ({
  consignments,
  currentUser,
  onUpdateStatus,
  onConfirmDelivery,
}) => {
  const [selectedId, setSelectedId] = useState<number>(consignments[0]?.consignment_id || 0);
  const [newStatus, setNewStatus] = useState<ConsignmentStatus>('In Transit');
  const [remarks, setRemarks] = useState('');
  
  // Delivery confirmation modal / form state
  const [receivedBy, setReceivedBy] = useState('');
  const [confRemarks, setConfRemarks] = useState('');

  const selectedConsignment = consignments.find(c => c.consignment_id === selectedId);

  const handleStatusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedConsignment) return;
    onUpdateStatus(selectedConsignment.consignment_id, newStatus, remarks);
    setRemarks('');
    alert(`Consignment ${selectedConsignment.tracking_number} status updated to ${newStatus}!`);
  };

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedConsignment) return;
    onConfirmDelivery(selectedConsignment.consignment_id, receivedBy, confRemarks);
    setReceivedBy('');
    setConfRemarks('');
    alert(`Delivery confirmed for ${selectedConsignment.tracking_number}!`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="bg-amber-100 text-amber-800 p-2.5 rounded-xl">
            <ClipboardCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Delivery & Milestone Management</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Update transit checkpoints and record formal delivery confirmations.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Select Consignment */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-2">
            Select Consignment
          </h3>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {consignments.map(c => {
              const isSelected = c.consignment_id === selectedId;
              return (
                <div
                  key={c.consignment_id}
                  onClick={() => {
                    setSelectedId(c.consignment_id);
                    setNewStatus(c.current_status);
                  }}
                  className={`p-3.5 rounded-xl border cursor-pointer transition ${
                    isSelected
                      ? 'bg-amber-50 border-amber-500 shadow-xs'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-slate-900 text-sm">{c.tracking_number}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      c.current_status === 'Delivered' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {c.current_status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 mt-1">To: {c.recipient_name} ({c.destination})</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Forms */}
        <div className="md:col-span-2 space-y-6">
          {selectedConsignment ? (
            <>
              {/* Update Status Form */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <Truck className="w-5 h-5 text-amber-500" />
                    <span>Update Milestone Status ({selectedConsignment.tracking_number})</span>
                  </h3>
                  <span className="text-xs font-semibold text-slate-500">
                    Current: <span className="text-amber-600 font-bold">{selectedConsignment.current_status}</span>
                  </span>
                </div>

                <form onSubmit={handleStatusSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      New Status Milestone *
                    </label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as ConsignmentStatus)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {STATUSES.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Milestone Remarks / Checkpoint Notes *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="e.g. Transit verified through Katsina express checkpoint..."
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-6 py-2.5 rounded-xl text-sm shadow transition flex items-center gap-2"
                    >
                      <Clock className="w-4 h-4" /> Update Milestone
                    </button>
                  </div>
                </form>
              </div>

              {/* Confirm Delivery Form */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Official Delivery Receipt & Sign-off</span>
                  </h3>
                </div>

                <form onSubmit={handleConfirmSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Received By (Recipient / Representative Name) *
                    </label>
                    <input
                      type="text"
                      required
                      value={receivedBy}
                      onChange={(e) => setReceivedBy(e.target.value)}
                      placeholder="e.g. Hajiya Fatima Bello"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                      Delivery Remarks / Condition Notes
                    </label>
                    <input
                      type="text"
                      value={confRemarks}
                      onChange={(e) => setConfRemarks(e.target.value)}
                      placeholder="e.g. All 10 grain bags received intact in excellent condition."
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm shadow transition flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Confirm & Close Delivery
                    </button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center text-slate-500">
              Please select a consignment from the left to manage status and delivery confirmation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
