import React, { useState } from 'react';
import { Users, Phone, MapPin, PlusCircle, Trash2 } from 'lucide-react';
import { Driver } from '../types';

interface DriversManagerProps {
  drivers: Driver[];
  onAddDriver: (driver: Driver) => void;
  onDeleteDriver: (id: number) => void;
}

export const DriversManager: React.FC<DriversManagerProps> = ({
  drivers,
  onAddDriver,
  onDeleteDriver,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDriver: Driver = {
      driver_id: Date.now(),
      full_name: fullName,
      phone,
      address,
      created_at: new Date().toISOString(),
    };
    onAddDriver(newDriver);
    setFullName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="bg-amber-100 text-amber-800 p-2.5 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Driver Roster Management</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Funtua Garage authorized transport drivers and haulage personnel.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Driver Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-amber-500" /> Register New Driver
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Malam Ibrahim Danladi"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Phone Contact *</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 08031234567"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Address / Garage Park</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Funtua Motor Park, Katsina Road"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-2.5 px-4 rounded-xl shadow transition text-sm flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" /> Save Driver Record
            </button>
          </form>
        </div>

        {/* Drivers List Grid */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 font-bold text-slate-900 text-sm">
              Authorized Roster ({drivers.length})
            </div>

            <div className="divide-y divide-slate-100">
              {drivers.map(d => (
                <div key={d.driver_id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900 text-base">{d.full_name}</div>
                    <div className="flex items-center gap-4 text-xs text-slate-600">
                      <span className="font-mono flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-slate-400" /> {d.phone}
                      </span>
                      {d.address && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" /> {d.address}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteDriver(d.driver_id)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg transition"
                    title="Remove driver"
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
