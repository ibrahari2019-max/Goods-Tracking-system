import React, { useState, useEffect } from 'react';
import { 
  initialUsers, 
  initialDrivers, 
  initialVehicles, 
  initialConsignments, 
  initialWaybills, 
  initialHistory, 
  initialConfirmations 
} from './data/mockData';
import { 
  User, 
  Driver, 
  Vehicle, 
  Consignment, 
  Waybill, 
  DeliveryStatusHistory, 
  DeliveryConfirmation, 
  ConsignmentStatus 
} from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LoginModal } from './components/LoginModal';
import { PublicTracking } from './components/PublicTracking';
import { Dashboard } from './components/Dashboard';
import { ConsignmentsList } from './components/ConsignmentsList';
import { RegisterConsignment } from './components/RegisterConsignment';
import { WaybillView } from './components/WaybillView';
import { DeliveryManagement } from './components/DeliveryManagement';
import { DriversManager } from './components/DriversManager';
import { VehiclesManager } from './components/VehiclesManager';
import { ReportsView } from './components/ReportsView';

export function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('fgsz_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState<string>('tracking');
  const [selectedConsignmentId, setSelectedConsignmentId] = useState<number | null>(null);
  const [editingConsignmentId, setEditingConsignmentId] = useState<number | null>(null);
  const [selectedWaybillNum, setSelectedWaybillNum] = useState<string | null>(null);

  const [users] = useState<User[]>(() => {
    const saved = localStorage.getItem('fgsz_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [drivers, setDrivers] = useState<Driver[]>(() => {
    const saved = localStorage.getItem('fgsz_drivers');
    return saved ? JSON.parse(saved) : initialDrivers;
  });

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('fgsz_vehicles');
    return saved ? JSON.parse(saved) : initialVehicles;
  });

  const [consignments, setConsignments] = useState<Consignment[]>(() => {
    const saved = localStorage.getItem('fgsz_consignments');
    return saved ? JSON.parse(saved) : initialConsignments;
  });

  const [waybills, setWaybills] = useState<Waybill[]>(() => {
    const saved = localStorage.getItem('fgsz_waybills');
    return saved ? JSON.parse(saved) : initialWaybills;
  });

  const [history, setHistory] = useState<DeliveryStatusHistory[]>(() => {
    const saved = localStorage.getItem('fgsz_history');
    return saved ? JSON.parse(saved) : initialHistory;
  });

  const [confirmations, setConfirmations] = useState<DeliveryConfirmation[]>(() => {
    const saved = localStorage.getItem('fgsz_confirmations');
    return saved ? JSON.parse(saved) : initialConfirmations;
  });

  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Persistence effects
  useEffect(() => {
    localStorage.setItem('fgsz_drivers', JSON.stringify(drivers));
  }, [drivers]);

  useEffect(() => {
    localStorage.setItem('fgsz_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('fgsz_consignments', JSON.stringify(consignments));
  }, [consignments]);

  useEffect(() => {
    localStorage.setItem('fgsz_waybills', JSON.stringify(waybills));
  }, [waybills]);

  useEffect(() => {
    localStorage.setItem('fgsz_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('fgsz_confirmations', JSON.stringify(confirmations));
  }, [confirmations]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('fgsz_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('fgsz_user');
    }
  }, [currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('tracking');
  };

  // Consignment CRUD
  const handleSaveConsignment = (consignment: Consignment, waybillNumber: string) => {
    const isExisting = consignments.some(c => c.consignment_id === consignment.consignment_id);
    if (isExisting) {
      setConsignments(prev => prev.map(c => c.consignment_id === consignment.consignment_id ? consignment : c));
      alert('Consignment updated successfully!');
    } else {
      setConsignments(prev => [consignment, ...prev]);
      // Create Waybill
      const newWaybill: Waybill = {
        waybill_id: Date.now(),
        consignment_id: consignment.consignment_id,
        waybill_number: waybillNumber,
        issue_date: new Date().toISOString(),
        issued_by: currentUser?.user_id || 1,
      };
      setWaybills(prev => [newWaybill, ...prev]);

      // Create Initial History
      const newHistory: DeliveryStatusHistory = {
        status_id: Date.now(),
        consignment_id: consignment.consignment_id,
        status: consignment.current_status,
        remarks: `Consignment registered and logged at Funtua Garage, Samaru, Zaria.`,
        updated_by: currentUser?.user_id || 1,
        updated_at: new Date().toISOString(),
      };
      setHistory(prev => [newHistory, ...prev]);
      alert(`Consignment registered successfully! Tracking #: ${consignment.tracking_number}`);
    }
    setActiveTab('consignments-list');
    setEditingConsignmentId(null);
  };

  const handleDeleteConsignment = (id: number) => {
    if (window.confirm('Are you sure you want to delete this consignment record?')) {
      setConsignments(prev => prev.filter(c => c.consignment_id !== id));
      setWaybills(prev => prev.filter(w => w.consignment_id !== id));
      setHistory(prev => prev.filter(h => h.consignment_id !== id));
      setConfirmations(prev => prev.filter(cf => cf.consignment_id !== id));
    }
  };

  // Milestone Status Update
  const handleUpdateStatus = (consignmentId: number, newStatus: ConsignmentStatus, remarks: string) => {
    setConsignments(prev => prev.map(c => c.consignment_id === consignmentId ? { ...c, current_status: newStatus } : c));
    const newHist: DeliveryStatusHistory = {
      status_id: Date.now(),
      consignment_id: consignmentId,
      status: newStatus,
      remarks,
      updated_by: currentUser?.user_id || 1,
      updated_at: new Date().toISOString(),
    };
    setHistory(prev => [newHist, ...prev]);
  };

  // Delivery Confirmation
  const handleConfirmDelivery = (consignmentId: number, receivedBy: string, remarks: string) => {
    setConsignments(prev => prev.map(c => c.consignment_id === consignmentId ? { ...c, current_status: 'Delivered' } : c));
    const newConf: DeliveryConfirmation = {
      confirmation_id: Date.now(),
      consignment_id: consignmentId,
      received_by: receivedBy,
      remarks,
      confirmed_by: currentUser?.user_id || 1,
      confirmed_at: new Date().toISOString(),
    };
    setConfirmations(prev => [...prev.filter(cf => cf.consignment_id !== consignmentId), newConf]);

    const newHist: DeliveryStatusHistory = {
      status_id: Date.now(),
      consignment_id: consignmentId,
      status: 'Delivered',
      remarks: `Delivered and confirmed signed by ${receivedBy}. ${remarks}`,
      updated_by: currentUser?.user_id || 1,
      updated_at: new Date().toISOString(),
    };
    setHistory(prev => [newHist, ...prev]);
  };

  // Drivers & Vehicles CRUD
  const handleAddDriver = (driver: Driver) => {
    setDrivers(prev => [driver, ...prev]);
    alert('Driver added to roster successfully!');
  };

  const handleDeleteDriver = (id: number) => {
    if (window.confirm('Remove this driver from the roster?')) {
      setDrivers(prev => prev.filter(d => d.driver_id !== id));
    }
  };

  const handleAddVehicle = (vehicle: Vehicle) => {
    setVehicles(prev => [vehicle, ...prev]);
    alert('Vehicle added to fleet successfully!');
  };

  const handleDeleteVehicle = (id: number) => {
    if (window.confirm('Remove this vehicle from the fleet?')) {
      setVehicles(prev => prev.filter(v => v.vehicle_id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-amber-500 selection:text-slate-900">
      <Navbar
        currentUser={currentUser}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex-1 flex flex-col md:flex-row">
        {currentUser && activeTab !== 'tracking' && activeTab !== 'waybill-view' && (
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        )}

        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'tracking' && (
            <PublicTracking
              consignments={consignments}
              drivers={drivers}
              vehicles={vehicles}
              waybills={waybills}
              history={history}
              confirmations={confirmations}
              onViewWaybill={(wbNum) => {
                setSelectedWaybillNum(wbNum);
                setActiveTab('waybill-view');
              }}
            />
          )}

          {currentUser && activeTab === 'dashboard' && (
            <Dashboard
              consignments={consignments}
              drivers={drivers}
              vehicles={vehicles}
              waybills={waybills}
              setActiveTab={setActiveTab}
              onViewConsignment={(id) => {
                const c = consignments.find(item => item.consignment_id === id);
                if (c) {
                  setActiveTab('tracking');
                }
              }}
              onViewWaybill={(wbNum) => {
                setSelectedWaybillNum(wbNum);
                setActiveTab('waybill-view');
              }}
            />
          )}

          {currentUser && activeTab === 'consignments-list' && (
            <ConsignmentsList
              consignments={consignments}
              waybills={waybills}
              setActiveTab={setActiveTab}
              onViewConsignment={(id) => {
                const c = consignments.find(item => item.consignment_id === id);
                if (c) {
                  setActiveTab('tracking');
                }
              }}
              onEditConsignment={(id) => {
                setEditingConsignmentId(id);
                setActiveTab('register');
              }}
              onDeleteConsignment={handleDeleteConsignment}
              onViewWaybill={(wbNum) => {
                setSelectedWaybillNum(wbNum);
                setActiveTab('waybill-view');
              }}
            />
          )}

          {currentUser && activeTab === 'register' && (
            <RegisterConsignment
              consignments={consignments}
              drivers={drivers}
              vehicles={vehicles}
              currentUser={currentUser}
              onSaveConsignment={handleSaveConsignment}
              onCancel={() => {
                setEditingConsignmentId(null);
                setActiveTab('consignments-list');
              }}
              editingConsignment={consignments.find(c => c.consignment_id === editingConsignmentId)}
            />
          )}

          {currentUser && activeTab === 'waybills' && (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 space-y-6">
              <h2 className="text-xl font-bold text-slate-900">Waybills Management</h2>
              <p className="text-sm text-slate-600">Select a waybill to print or view official documentation.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {waybills.map(w => {
                  const c = consignments.find(item => item.consignment_id === w.consignment_id);
                  return (
                    <div key={w.waybill_id} className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3">
                      <div className="font-mono font-bold text-slate-900">{w.waybill_number}</div>
                      <div className="text-xs text-slate-600">Tracking: {c?.tracking_number}</div>
                      <div className="text-xs text-slate-600">Destination: {c?.destination}</div>
                      <button
                        onClick={() => {
                          setSelectedWaybillNum(w.waybill_number);
                          setActiveTab('waybill-view');
                        }}
                        className="w-full bg-slate-900 text-white py-2 rounded-lg text-xs font-semibold hover:bg-slate-800 transition"
                      >
                        Print Official Waybill
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'waybill-view' && selectedWaybillNum && (
            <WaybillView
              waybillNumber={selectedWaybillNum}
              consignments={consignments}
              waybills={waybills}
              drivers={drivers}
              vehicles={vehicles}
              onBack={() => setActiveTab(currentUser ? 'dashboard' : 'tracking')}
            />
          )}

          {currentUser && activeTab === 'delivery' && (
            <DeliveryManagement
              consignments={consignments}
              currentUser={currentUser}
              onUpdateStatus={handleUpdateStatus}
              onConfirmDelivery={handleConfirmDelivery}
            />
          )}

          {currentUser && activeTab === 'drivers' && (
            <DriversManager
              drivers={drivers}
              onAddDriver={handleAddDriver}
              onDeleteDriver={handleDeleteDriver}
            />
          )}

          {currentUser && activeTab === 'vehicles' && (
            <VehiclesManager
              vehicles={vehicles}
              onAddVehicle={handleAddVehicle}
              onDeleteVehicle={handleDeleteVehicle}
            />
          )}

          {currentUser && activeTab === 'reports' && (
            <ReportsView
              consignments={consignments}
              drivers={drivers}
              vehicles={vehicles}
            />
          )}
        </main>
      </div>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
        users={users}
      />

      <footer className="no-print bg-slate-900 text-slate-400 py-6 text-center text-xs border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="font-medium text-slate-300">Goods Tracking and Transportation Management System — Funtua Garage, Samaru, Zaria</p>
          <p>© 2026 Funtua Garage Haulage Operations. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
export default App;
