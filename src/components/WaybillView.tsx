import React from 'react';
import { Printer, ArrowLeft, ShieldCheck, Truck, Package } from 'lucide-react';
import { Consignment, Waybill, Driver, Vehicle } from '../types';

interface WaybillViewProps {
  waybillNumber: string;
  consignments: Consignment[];
  waybills: Waybill[];
  drivers: Driver[];
  vehicles: Vehicle[];
  onBack: () => void;
}

export const WaybillView: React.FC<WaybillViewProps> = ({
  waybillNumber,
  consignments,
  waybills,
  drivers,
  vehicles,
  onBack,
}) => {
  const waybill = waybills.find(w => w.waybill_number === waybillNumber);
  const consignment = waybill ? consignments.find(c => c.consignment_id === waybill.consignment_id) : null;
  const driver = consignment?.driver_id ? drivers.find(d => d.driver_id === consignment.driver_id) : null;
  const vehicle = consignment?.vehicle_id ? vehicles.find(v => v.vehicle_id === consignment.vehicle_id) : null;

  if (!waybill || !consignment) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Waybill Not Found</h2>
        <p className="text-sm text-slate-500">The requested waybill number "{waybillNumber}" could not be located.</p>
        <button
          onClick={onBack}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          Return Back
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Top No-Print Controls */}
      <div className="no-print flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 bg-white px-3 py-2 rounded-lg border border-slate-200 transition shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
        <button
          onClick={handlePrint}
          className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-5 py-2.5 rounded-xl text-sm shadow transition flex items-center gap-2"
        >
          <Printer className="w-4 h-4" /> Print Official Waybill
        </button>
      </div>

      {/* Printable Waybill Document */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-300 p-8 sm:p-12 print-container relative overflow-hidden space-y-8">
        {/* Verification Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 rotate-[-25deg]">
          <span className="text-8xl font-black uppercase tracking-widest text-slate-900">
            FUNTUA GARAGE OFFICIAL
          </span>
        </div>

        {/* Header */}
        <div className="border-b-2 border-slate-900 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-slate-900 text-amber-400 p-3 rounded-xl font-extrabold flex items-center justify-center shadow">
              <Truck className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                FUNTUA GARAGE TRANSPORTATION
              </h1>
              <p className="text-xs font-semibold text-slate-600 tracking-wide uppercase">
                Samaru Motor Park, Zaria, Kaduna State — Official Goods Waybill
              </p>
            </div>
          </div>

          <div className="text-right sm:text-right bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Waybill Number</div>
            <div className="text-xl font-mono font-black text-slate-900">{waybill.waybill_number}</div>
            <div className="text-xs text-slate-500 font-mono mt-1">
              Issued: {new Date(waybill.issue_date).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Tracking & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-sm">
          <div>
            <span className="text-xs text-slate-500 block font-semibold uppercase">Tracking Number</span>
            <span className="font-mono font-bold text-slate-900 text-base">{consignment.tracking_number}</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 block font-semibold uppercase">Destination</span>
            <span className="font-bold text-amber-700 text-base">{consignment.destination}</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 block font-semibold uppercase">Current Status</span>
            <span className="font-bold text-slate-900 uppercase text-xs bg-white px-2.5 py-1 rounded border border-slate-300 inline-block mt-0.5">
              {consignment.current_status}
            </span>
          </div>
        </div>

        {/* Sender and Recipient Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
              Consignor (Sender)
            </h3>
            <div className="font-bold text-slate-900 text-base">{consignment.sender_name}</div>
            <div className="text-xs text-slate-600 font-mono">Phone: {consignment.sender_contact}</div>
            <div className="text-xs text-slate-600">{consignment.sender_address || 'Samaru, Zaria'}</div>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
              Consignee (Recipient)
            </h3>
            <div className="font-bold text-slate-900 text-base">{consignment.recipient_name}</div>
            <div className="text-xs text-slate-600 font-mono">Phone: {consignment.recipient_contact}</div>
            <div className="text-xs text-slate-600">{consignment.recipient_address || consignment.destination}</div>
          </div>
        </div>

        {/* Goods Table */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Consignment Goods Specification
          </h3>
          <table className="w-full text-left border-collapse border border-slate-300 text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold text-xs uppercase">
                <th className="border border-slate-300 p-3">Item Description</th>
                <th className="border border-slate-300 p-3 w-32">Category</th>
                <th className="border border-slate-300 p-3 w-24 text-center">Quantity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-300 p-3 text-slate-900 font-medium">
                  {consignment.goods_description}
                  {consignment.special_instructions && (
                    <div className="text-xs text-amber-700 mt-1 font-semibold">
                      Note: {consignment.special_instructions}
                    </div>
                  )}
                </td>
                <td className="border border-slate-300 p-3 text-slate-700">
                  {consignment.goods_category || 'General Cargo'}
                </td>
                <td className="border border-slate-300 p-3 text-center font-bold text-slate-900 font-mono">
                  {consignment.quantity}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Transport & Driver Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-200 text-sm">
          <div>
            <span className="text-xs text-slate-500 block font-semibold uppercase">Haulage Driver</span>
            <div className="font-bold text-slate-900 mt-1">{driver ? driver.full_name : 'Assigned Driver Pending'}</div>
            <div className="text-xs text-slate-600 font-mono">{driver?.phone}</div>
          </div>
          <div>
            <span className="text-xs text-slate-500 block font-semibold uppercase">Vehicle Registration</span>
            <div className="font-bold text-slate-900 mt-1 font-mono">{vehicle ? vehicle.registration_number : 'Assigned Vehicle Pending'}</div>
            <div className="text-xs text-slate-600">{vehicle?.vehicle_type}</div>
          </div>
        </div>

        {/* Signatures & Seal */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t-2 border-slate-200 text-xs text-slate-700">
          <div className="space-y-8">
            <div className="border-b border-slate-400 pb-1 font-mono">_______________________</div>
            <div>
              <span className="font-bold block text-slate-900">Dispatcher Signature</span>
              <span className="text-slate-500">Funtua Garage Counter</span>
            </div>
          </div>

          <div className="space-y-8">
            <div className="border-b border-slate-400 pb-1 font-mono">_______________________</div>
            <div>
              <span className="font-bold block text-slate-900">Driver Acknowledgment</span>
              <span className="text-slate-500">Haulage Officer</span>
            </div>
          </div>

          <div className="space-y-2 col-span-2 sm:col-span-1 flex flex-col items-center justify-center bg-slate-50 border border-slate-300 rounded-xl p-4 text-center">
            <ShieldCheck className="w-8 h-8 text-amber-600 mb-1" />
            <span className="font-bold text-slate-900 uppercase text-[11px]">Official Station Stamp</span>
            <span className="text-[10px] text-slate-500">Samaru Motor Park, Zaria</span>
          </div>
        </div>
      </div>
    </div>
  );
};
