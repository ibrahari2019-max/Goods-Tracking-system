import React, { useState } from 'react';
import { Truck, PlusCircle, Trash2 } from 'lucide-react';
import { Vehicle } from '../types';

interface VehiclesManagerProps {
  vehicles: Vehicle[];
  onAddVehicle: (vehicle: Vehicle) => void;
  onDeleteVehicle: (id: number) => void;
}

export const VehiclesManager: React.FC<VehiclesManagerProps> = ({
  vehicles,
  onAddVehicle,
  onDeleteVehicle,
}) => {
  const [regNum, setRegNum] = useState('');
  const [vehicleType, setVehicleType] = useState('Canter Truck (3-Tonne)');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newVehicle: Vehicle = {
      vehicle_id: Date.now(),
      registration_number: regNum.toUpperCase(),
      vehicle_type: vehicleType,
      description,
      created_at: new Date().toISOString(),
    };
    onAddVehicle(newVehicle);
    setRegNum('');
    setDescription('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="bg-amber-100 text-amber-800 p-2.5 rounded-xl">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Vehicle Fleet Management</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Haulage trucks, lorries, and transit vans operated by Funtua Garage.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Vehicle Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-amber-500" /> Register Fleet Vehicle
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Registration Number *</label>
              <input
                type="text"
                required
                value={regNum}
                onChange={(e) => setRegNum(e.target.value)}
                placeholder="e.g. KTR-428-XA"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Vehicle Type *</label>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="Canter Truck (3-Tonne)">Canter Truck (3-Tonne)</option>
                <option value="Toyota Dyna Truck">Toyota Dyna Truck</option>
                <option value="Ford Transit Bus (Cargo)">Ford Transit Bus (Cargo)</option>
                <option value="Mercedes 911 Lorry">Mercedes 911 Lorry</option>
                <option value="Heavy Haulage Trailer">Heavy Haulage Trailer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Description / Notes</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. White Mitsubishi Canter with canvas cover"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-2.5 px-4 rounded-xl shadow transition text-sm flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" /> Save Vehicle Record
            </button>
          </form>
        </div>

        {/* Vehicles Grid */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-bold text-slate-900 text-sm">
              Registered Fleet ({vehicles.length})
            </div>

            <div className="divide-y divide-slate-100">
              {vehicles.map(v => (
                <div key={v.vehicle_id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                  <div className="space-y-1">
                    <div className="font-mono font-bold text-slate-900 text-base">{v.registration_number}</div>
                    <div className="text-xs font-semibold text-amber-700">{v.vehicle_type}</div>
                    {v.description && (
                      <div className="text-xs text-slate-500">{v.description}</div>
                    )}
                  </div>

                  <button
                    onClick={() => onDeleteVehicle(v.vehicle_id)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg transition"
                    title="Remove vehicle"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
