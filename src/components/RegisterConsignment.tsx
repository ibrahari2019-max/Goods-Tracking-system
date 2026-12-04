import React, { useState } from 'react';
import { Package, Truck, User, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Consignment, Driver, Vehicle, User as UserType } from '../types';

interface RegisterConsignmentProps {
  consignments: Consignment[];
  drivers: Driver[];
  vehicles: Vehicle[];
  currentUser: UserType | null;
  onSaveConsignment: (consignment: Consignment, waybillNumber: string) => void;
  onCancel: () => void;
  editingConsignment?: Consignment | null;
}

export const RegisterConsignment: React.FC<RegisterConsignmentProps> = ({
  consignments,
  drivers,
  vehicles,
  currentUser,
  onSaveConsignment,
  onCancel,
  editingConsignment,
}) => {
  const nextNum = consignments.length + 1;
  const padNum = String(nextNum).padStart(6, '0');
  const defaultTracking = `FGSZ-2026-${padNum}`;
  const defaultWaybill = `WB-2026-${padNum}`;

  const [senderName, setSenderName] = useState(editingConsignment?.sender_name || '');
  const [senderContact, setSenderContact] = useState(editingConsignment?.sender_contact || '');
  const [senderAddress, setSenderAddress] = useState(editingConsignment?.sender_address || '');
  const [recipientName, setRecipientName] = useState(editingConsignment?.recipient_name || '');
  const [recipientContact, setRecipientContact] = useState(editingConsignment?.recipient_contact || '');
  const [recipientAddress, setRecipientAddress] = useState(editingConsignment?.recipient_address || '');
  const [goodsDescription, setGoodsDescription] = useState(editingConsignment?.goods_description || '');
  const [quantity, setQuantity] = useState(editingConsignment?.quantity || 1);
  const [goodsCategory, setGoodsCategory] = useState(editingConsignment?.goods_category || 'General Cargo');
  const [specialInstructions, setSpecialInstructions] = useState(editingConsignment?.special_instructions || '');
  const [destination, setDestination] = useState(editingConsignment?.destination || 'Funtua');
  const [estimatedTransitHours, setEstimatedTransitHours] = useState(editingConsignment?.estimated_transit_hours || 6);
  const [dispatchDate, setDispatchDate] = useState(editingConsignment?.dispatch_date || new Date().toISOString().split('T')[0]);
  const [driverId, setDriverId] = useState<number | null>(editingConsignment?.driver_id || drivers[0]?.driver_id || null);
  const [vehicleId, setVehicleId] = useState<number | null>(editingConsignment?.vehicle_id || vehicles[0]?.vehicle_id || null);
  const [status, setStatus] = useState(editingConsignment?.current_status || 'Registered');

  const handleDestinationChange = (dest: string) => {
    setDestination(dest);
    const hoursMap: Record<string, number> = {
      'Kaduna': 4,
      'Funtua': 6,
      'Katsina': 8,
      'Jos': 10,
      'Kano': 12,
      'Sokoto': 16,
      'Abuja': 18,
    };
    setEstimatedTransitHours(hoursMap[dest] || 6);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trackingNumber = editingConsignment ? editingConsignment.tracking_number : defaultTracking;
    const waybillNumber = defaultWaybill;

    const newConsignment: Consignment = {
      consignment_id: editingConsignment ? editingConsignment.consignment_id : Date.now(),
      tracking_number: trackingNumber,
      sender_name: senderName,
      sender_contact: senderContact,
      sender_address: senderAddress,
      recipient_name: recipientName,
      recipient_contact: recipientContact,
      recipient_address: recipientAddress,
      goods_description: goodsDescription,
      quantity: Number(quantity),
      goods_category: goodsCategory,
      special_instructions: specialInstructions,
      destination,
      dispatch_date: dispatchDate,
      estimated_transit_hours: Number(estimatedTransitHours),
      driver_id: driverId ? Number(driverId) : null,
      vehicle_id: vehicleId ? Number(vehicleId) : null,
      current_status: status as any,
      registered_by: currentUser?.user_id || 1,
      created_at: editingConsignment ? editingConsignment.created_at : new Date().toISOString(),
    };

    onSaveConsignment(newConsignment, waybillNumber);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <button
          onClick={onCancel}
          className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 bg-white px-3 py-2 rounded-lg border border-slate-200 transition shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Ledger
        </button>
        <div className="text-xs font-mono text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
          Tracking #: <span className="font-bold text-slate-900">{editingConsignment ? editingConsignment.tracking_number : defaultTracking}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 text-white p-6">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 p-2.5 rounded-lg text-slate-900">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">
                {editingConsignment ? 'Edit Consignment Record' : 'Register New Consignment'}
              </h1>
              <p className="text-xs text-slate-400">Funtua Garage, Samaru, Zaria Dispatch Counter</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
          {/* Section 1: Sender & Recipient */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <User className="w-4 h-4 text-amber-500" /> Sender & Recipient Particulars
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Sender */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-700 uppercase">Sender Information</span>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Sender Full Name *</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alhaji Bashir Umar"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Sender Phone Contact *</label>
                  <input
                    type="text"
                    required
                    value={senderContact}
                    onChange={(e) => setSenderContact(e.target.value)}
                    placeholder="e.g. 08031112233"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Sender Address</label>
                  <input
                    type="text"
                    value={senderAddress}
                    onChange={(e) => setSenderAddress(e.target.value)}
                    placeholder="e.g. Samaru Market Road, Zaria"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Recipient */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-700 uppercase">Recipient Information</span>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Recipient Full Name *</label>
                  <input
                    type="text"
                    required
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="e.g. Hajiya Fatima Bello"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Recipient Phone Contact *</label>
                  <input
                    type="text"
                    required
                    value={recipientContact}
                    onChange={(e) => setRecipientContact(e.target.value)}
                    placeholder="e.g. 08064445566"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Recipient Address / Delivery Location</label>
                  <input
                    type="text"
                    value={recipientAddress}
                    onChange={(e) => setRecipientAddress(e.target.value)}
                    placeholder="e.g. Central Market, Funtua"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Goods & Route */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <Package className="w-4 h-4 text-amber-500" /> Goods Description & Haulage Route
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-600 mb-1">Goods Description *</label>
                <textarea
                  required
                  rows={3}
                  value={goodsDescription}
                  onChange={(e) => setGoodsDescription(e.target.value)}
                  placeholder="Describe goods, package type, contents..."
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Quantity / Units *</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Goods Category</label>
                  <select
                    value={goodsCategory}
                    onChange={(e) => setGoodsCategory(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="Agricultural Produce">Agricultural Produce</option>
                    <option value="Electronics & Equipment">Electronics & Equipment</option>
                    <option value="Textiles & Apparel">Textiles & Apparel</option>
                    <option value="Fragile Goods">Fragile Goods</option>
                    <option value="Spare Parts">Spare Parts</option>
                    <option value="General Cargo">General Cargo</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Destination Terminal *</label>
                <select
                  value={destination}
                  onChange={(e) => handleDestinationChange(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-semibold"
                >
                  <option value="Funtua">Funtua</option>
                  <option value="Kano">Kano</option>
                  <option value="Katsina">Katsina</option>
                  <option value="Kaduna">Kaduna</option>
                  <option value="Jos">Jos</option>
                  <option value="Sokoto">Sokoto</option>
                  <option value="Abuja">Abuja</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Destination Timer (Hours) *</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={estimatedTransitHours}
                  onChange={(e) => setEstimatedTransitHours(Number(e.target.value))}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
                  title="Estimated transit duration timer for destination"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Dispatch Date</label>
                <input
                  type="date"
                  value={dispatchDate}
                  onChange={(e) => setDispatchDate(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Initial Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-semibold text-amber-700"
                >
                  <option value="Registered">Registered</option>
                  <option value="Dispatched">Dispatched</option>
                  <option value="In Transit">In Transit</option>
                  <option value="Arrived">Arrived</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Special Instructions / Handling Notes</label>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. Fragile. Keep away from moisture."
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Section 3: Transport Assignment */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-500" /> Transport Assignment (Driver & Vehicle)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Assigned Driver</label>
                <select
                  value={driverId || ''}
                  onChange={(e) => setDriverId(e.target.value ? Number(e.target.value) : null)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="">-- Select Driver --</option>
                  {drivers.map(d => (
                    <option key={d.driver_id} value={d.driver_id}>
                      {d.full_name} ({d.phone})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Assigned Vehicle</label>
                <select
                  value={vehicleId || ''}
                  onChange={(e) => setVehicleId(e.target.value ? Number(e.target.value) : null)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="">-- Select Vehicle --</option>
                  {vehicles.map(v => (
                    <option key={v.vehicle_id} value={v.vehicle_id}>
                      {v.registration_number} - {v.vehicle_type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-6 py-2.5 rounded-xl text-sm shadow transition flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              {editingConsignment ? 'Update Consignment' : 'Save & Generate Waybill'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
