import React, { useState } from 'react';
import { 
  Search, 
  Truck, 
  Package, 
  MapPin, 
  Calendar, 
  User, 
  Phone, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ExternalLink,
  Printer
} from 'lucide-react';
import { Consignment, Driver, Vehicle, Waybill, DeliveryStatusHistory, DeliveryConfirmation, ConsignmentStatus } from '../types';

interface PublicTrackingProps {
  consignments: Consignment[];
  drivers: Driver[];
  vehicles: Vehicle[];
  waybills: Waybill[];
  history: DeliveryStatusHistory[];
  confirmations: DeliveryConfirmation[];
  onViewWaybill: (waybillNumber: string) => void;
  initialQuery?: string;
}

const STEPS: ConsignmentStatus[] = ['Registered', 'Dispatched', 'In Transit', 'Arrived', 'Delivered'];

export const PublicTracking: React.FC<PublicTrackingProps> = ({
  consignments,
  drivers,
  vehicles,
  waybills,
  history,
  confirmations,
  onViewWaybill,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [searchedQuery, setSearchedQuery] = useState(initialQuery);
  const [selectedConsignment, setSelectedConsignment] = useState<Consignment | null>(
    initialQuery ? consignments.find(c => c.tracking_number.toLowerCase() === initialQuery.toLowerCase()) || null : null
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchedQuery(trimmed);
    const found = consignments.find(
      c => c.tracking_number.toLowerCase() === trimmed.toLowerCase() ||
           c.recipient_contact.includes(trimmed) ||
           c.sender_contact.includes(trimmed)
    );
    setSelectedConsignment(found || null);
  };

  const handleQuickSelect = (trackingNum: string) => {
    setQuery(trackingNum);
    setSearchedQuery(trackingNum);
    const found = consignments.find(c => c.tracking_number === trackingNum);
    setSelectedConsignment(found || null);
  };

  const getStepIndex = (status: ConsignmentStatus) => {
    return STEPS.indexOf(status);
  };

  const getDriver = (driverId?: number | null) => drivers.find(d => d.driver_id === driverId);
  const getVehicle = (vehicleId?: number | null) => vehicles.find(v => v.vehicle_id === vehicleId);
  const getWaybill = (consignmentId: number) => waybills.find(w => w.consignment_id === consignmentId);
  const getConsignmentHistory = (consignmentId: number) => history.filter(h => h.consignment_id === consignmentId);
  const getConfirmation = (consignmentId: number) => confirmations.find(c => c.consignment_id === consignmentId);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-8 shadow-xl border border-slate-700/60 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8 pointer-events-none">
          <Truck className="w-64 h-64 text-amber-400" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold px-3 py-1 rounded-full inline-block">
            Funtua Garage, Samaru, Zaria
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Consignment Tracking Portal
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Track your goods in real-time across our haulage network. Enter your tracking number or phone number below to view the milestone progress and waybill status.
          </p>

          <form onSubmit={handleSearch} className="pt-2 flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. FGSZ-2026-000001"
                className="w-full pl-11 pr-4 py-3 bg-white/10 backdrop-blur-md border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm font-mono shadow-inner"
              />
            </div>
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-6 py-3 rounded-xl transition shadow-lg flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              Track Goods
            </button>
          </form>

          {/* Quick Demo Badges */}
          <div className="pt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium">Sample Tracking Numbers:</span>
            {consignments.slice(0, 5).map(c => (
              <button
                key={c.tracking_number}
                type="button"
                onClick={() => handleQuickSelect(c.tracking_number)}
                className="bg-slate-800/80 hover:bg-slate-700 text-amber-400 border border-slate-600 px-2.5 py-1 rounded-md font-mono transition"
              >
                {c.tracking_number}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result Display */}
      {searchedQuery && !selectedConsignment && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center space-y-3">
          <div className="bg-amber-100 text-amber-800 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Consignment Not Found</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            No consignment matching <span className="font-mono font-semibold text-slate-800">"{searchedQuery}"</span> was found in our system ledger. Please verify the tracking number and try again.
          </p>
        </div>
      )}

      {selectedConsignment && (() => {
        const currentStepIdx = getStepIndex(selectedConsignment.current_status);
        const driver = getDriver(selectedConsignment.driver_id);
        const vehicle = getVehicle(selectedConsignment.vehicle_id);
        const waybill = getWaybill(selectedConsignment.consignment_id);
        const consHistory = getConsignmentHistory(selectedConsignment.consignment_id);
        const confirmation = getConfirmation(selectedConsignment.consignment_id);

        return (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Status Card & Stepper */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Tracking Number
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900">
                    {selectedConsignment.tracking_number}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {waybill && (
                    <button
                      onClick={() => onViewWaybill(waybill.waybill_number)}
                      className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-2 shadow"
                    >
                      <Printer className="w-4 h-4 text-amber-400" />
                      View Waybill ({waybill.waybill_number})
                    </button>
                  )}
                  <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide ${
                    selectedConsignment.current_status === 'Delivered'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : selectedConsignment.current_status === 'Arrived'
                      ? 'bg-blue-100 text-blue-800 border border-blue-300'
                      : selectedConsignment.current_status === 'In Transit'
                      ? 'bg-purple-100 text-purple-800 border border-purple-300'
                      : selectedConsignment.current_status === 'Dispatched'
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : 'bg-slate-100 text-slate-800 border border-slate-300'
                  }`}>
                    {selectedConsignment.current_status}
                  </span>
                </div>
              </div>

              {/* 5-Step Visual Stepper */}
              <div className="py-4">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-6">
                  Milestone Progress Stepper
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-0 relative">
                  {STEPS.map((step, idx) => {
                    const isCompleted = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;
                    return (
                      <div key={step} className="flex flex-col items-center text-center relative z-10">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-md ${
                          isCompleted
                            ? 'bg-amber-500 text-slate-900 ring-4 ring-amber-100'
                            : 'bg-slate-100 text-slate-400 border border-slate-200'
                        }`}>
                          {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                        </div>
                        <div className={`mt-2 text-xs font-semibold ${isCurrent ? 'text-amber-600 font-bold' : isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                          {step}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Destination Transit Timer Card */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-500 text-slate-900 p-2.5 rounded-lg">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-900">Destination Transit Timer</div>
                    <div className="text-sm font-semibold text-slate-800">
                      Target Destination: <span className="text-amber-700 font-bold">{selectedConsignment.destination}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Estimated Transit Duration</div>
                  <div className="text-lg font-mono font-black text-slate-900">
                    {selectedConsignment.estimated_transit_hours || 6} Hours
                  </div>
                </div>
              </div>
            </div>

            {/* Grid details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left 2 Cols: Goods & Route */}
              <div className="md:col-span-2 space-y-6">
                {/* Goods Details */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-base border-b border-slate-100 pb-3">
                    <Package className="w-5 h-5 text-amber-500" />
                    <span>Consignment & Goods Information</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block font-medium">Goods Category</span>
                      <span className="font-semibold text-slate-800">{selectedConsignment.goods_category || 'General Cargo'}</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block font-medium">Quantity / Units</span>
                      <span className="font-semibold text-slate-800">{selectedConsignment.quantity} unit(s)</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-slate-500 block font-medium">Goods Description</span>
                      <p className="font-medium text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-100 mt-1">
                        {selectedConsignment.goods_description}
                      </p>
                    </div>
                    {selectedConsignment.special_instructions && (
                      <div className="sm:col-span-2">
                        <span className="text-xs text-amber-600 block font-bold uppercase tracking-wider">Special Handling Instructions</span>
                        <p className="text-amber-900 bg-amber-50 p-3 rounded-lg border border-amber-200 text-xs mt-1">
                          {selectedConsignment.special_instructions}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Timeline History */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-base border-b border-slate-100 pb-3">
                    <Clock className="w-5 h-5 text-amber-500" />
                    <span>Milestone Audit & Transit History</span>
                  </div>

                  <div className="space-y-4 pl-2">
                    {consHistory.map((h, i) => (
                      <div key={h.status_id || i} className="relative pl-6 pb-4 border-l-2 border-amber-400 last:pb-0">
                        <div className="absolute -left-[9px] top-0.5 w-4 h-4 rounded-full bg-amber-500 ring-4 ring-white" />
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <span className="font-bold text-slate-900 text-sm">{h.status}</span>
                          <span className="text-xs text-slate-500 font-mono">
                            {new Date(h.updated_at).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          {h.remarks || 'Status updated.'}
                        </p>
                      </div>
                    ))}
                  </div>

                  {confirmation && (
                    <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span>Delivery Confirmed & Received</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 text-xs text-emerald-900 gap-2 pt-1">
                        <div>
                          <span className="font-medium opacity-75">Received By:</span>{' '}
                          <span className="font-bold">{confirmation.received_by}</span>
                        </div>
                        <div>
                          <span className="font-medium opacity-75">Confirmation Time:</span>{' '}
                          <span className="font-mono">{new Date(confirmation.confirmed_at).toLocaleString()}</span>
                        </div>
                        {confirmation.remarks && (
                          <div className="sm:col-span-2">
                            <span className="font-medium opacity-75">Recipient Notes:</span> {confirmation.remarks}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Col: Sender, Recipient, Driver & Vehicle */}
              <div className="space-y-6">
                {/* Route & Destination */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-base border-b border-slate-100 pb-3">
                    <MapPin className="w-5 h-5 text-amber-500" />
                    <span>Route Details</span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block font-medium">Origin Terminal</span>
                      <span className="font-semibold text-slate-800">Funtua Garage, Samaru, Zaria</span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block font-medium">Destination Terminal</span>
                      <span className="font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md inline-block mt-1 font-bold">
                        {selectedConsignment.destination}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block font-medium">Dispatch Date</span>
                      <span className="font-mono text-xs text-slate-800">
                        {selectedConsignment.dispatch_date || 'Pending dispatch'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sender & Recipient */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-base border-b border-slate-100 pb-3">
                    <User className="w-5 h-5 text-amber-500" />
                    <span>Parties Involved</span>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Sender</span>
                      <div className="font-bold text-slate-900">{selectedConsignment.sender_name}</div>
                      <div className="text-xs text-slate-600 flex items-center gap-1.5 font-mono">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        {selectedConsignment.sender_contact}
                      </div>
                      {selectedConsignment.sender_address && (
                        <div className="text-xs text-slate-500">{selectedConsignment.sender_address}</div>
                      )}
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Recipient</span>
                      <div className="font-bold text-slate-900">{selectedConsignment.recipient_name}</div>
                      <div className="text-xs text-slate-600 flex items-center gap-1.5 font-mono">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        {selectedConsignment.recipient_contact}
                      </div>
                      {selectedConsignment.recipient_address && (
                        <div className="text-xs text-slate-500">{selectedConsignment.recipient_address}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Assigned Driver & Vehicle */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-base border-b border-slate-100 pb-3">
                    <Truck className="w-5 h-5 text-amber-500" />
                    <span>Assigned Transport</span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block font-medium">Assigned Driver</span>
                      {driver ? (
                        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 mt-1">
                          <div className="font-bold text-slate-900">{driver.full_name}</div>
                          <div className="text-xs text-slate-600 font-mono mt-0.5">{driver.phone}</div>
                        </div>
                      ) : (
                        <span className="text-xs italic text-slate-400">Not assigned yet</span>
                      )}
                    </div>

                    <div>
                      <span className="text-xs text-slate-500 block font-medium">Assigned Vehicle</span>
                      {vehicle ? (
                        <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 mt-1">
                          <div className="font-bold text-slate-900 font-mono">{vehicle.registration_number}</div>
                          <div className="text-xs text-slate-600">{vehicle.vehicle_type}</div>
                        </div>
                      ) : (
                        <span className="text-xs italic text-slate-400">Not assigned yet</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
