import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import CustomerList from './components/CustomerList';
import AddCustomer from './components/AddCustomer';
import EditCustomer from './components/EditCustomer';
import CustomerDetails from './components/CustomerDetails';
import DeleteConfirmation from './components/DeleteConfirmation';
import { mockCustomers, mockDeals, mockActivities } from './data/mockData';
import { Customer } from './types';
import './index.css';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  
  // Customer management state
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [loading, setLoading] = useState(false);

  // Customer CRUD handlers
  const handleAddCustomer = async (customerData: Omit<Customer, 'id'>) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newCustomer: Customer = {
      ...customerData,
      id: Date.now().toString()
    };
    
    setCustomers(prev => [...prev, newCustomer]);
    setLoading(false);
    setShowAddCustomer(false);
  };

  const handleUpdateCustomer = async (updatedCustomer: Customer) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setCustomers(prev => 
      prev.map(c => c.id === updatedCustomer.id ? updatedCustomer : c)
    );
    setLoading(false);
    setEditingCustomer(null);
    setSelectedCustomer(updatedCustomer);
  };

  const handleDeleteCustomer = async () => {
    if (!customerToDelete) return;
    
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    setCustomers(prev => prev.filter(c => c.id !== customerToDelete.id));
    setLoading(false);
    setCustomerToDelete(null);
    setSelectedCustomer(null);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'customers':
        return (
          <div className="p-6">
            <CustomerList
              customers={customers}
              onAddCustomer={() => setShowAddCustomer(true)}
              onEditCustomer={(customer) => setEditingCustomer(customer)}
              onDeleteCustomer={(customerId) => setCustomerToDelete(customers.find(c => c.id === customerId) || null)}
              onViewCustomer={(customer) => setSelectedCustomer(customer)}
              loading={loading}
            />
          </div>
        );
      case 'deals':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Deals Management</h1>
            <div className="bg-white rounded-lg p-6 card-shadow">
              <p className="text-gray-600">Deals management coming soon...</p>
            </div>
          </div>
        );
      case 'pipeline':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Sales Pipeline</h1>
            <div className="bg-white rounded-lg p-6 card-shadow">
              <p className="text-gray-600">Pipeline visualization coming soon...</p>
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Analytics</h1>
            <div className="bg-white rounded-lg p-6 card-shadow">
              <p className="text-gray-600">Advanced analytics coming soon...</p>
            </div>
          </div>
        );
      case 'activities':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Activities</h1>
            <div className="bg-white rounded-lg p-6 card-shadow">
              <p className="text-gray-600">Activity tracking coming soon...</p>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Reports</h1>
            <div className="bg-white rounded-lg p-6 card-shadow">
              <p className="text-gray-600">Reporting dashboard coming soon...</p>
            </div>
          </div>
        );
      case 'forecasting':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Sales Forecasting</h1>
            <div className="bg-white rounded-lg p-6 card-shadow">
              <p className="text-gray-600">Forecasting tools coming soon...</p>
            </div>
          </div>
        );
      case 'calendar':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Calendar</h1>
            <div className="bg-white rounded-lg p-6 card-shadow">
              <p className="text-gray-600">Calendar integration coming soon...</p>
            </div>
          </div>
        );
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>

      {/* Modals */}
      {showAddCustomer && (
        <AddCustomer
          onSave={handleAddCustomer}
          onCancel={() => setShowAddCustomer(false)}
          loading={loading}
        />
      )}

      {editingCustomer && (
        <EditCustomer
          customer={editingCustomer}
          onSave={handleUpdateCustomer}
          onCancel={() => setEditingCustomer(null)}
          loading={loading}
        />
      )}

      {selectedCustomer && (
        <CustomerDetails
          customer={selectedCustomer}
          deals={mockDeals}
          activities={mockActivities}
          onEdit={() => {
            setEditingCustomer(selectedCustomer);
          }}
          onDelete={() => {
            setCustomerToDelete(selectedCustomer);
          }}
          onClose={() => setSelectedCustomer(null)}
        />
      )}

      {customerToDelete && (
        <DeleteConfirmation
          customer={customerToDelete}
          onConfirm={handleDeleteCustomer}
          onCancel={() => setCustomerToDelete(null)}
          loading={loading}
        />
      )}
    </div>
  );
};

export default App;
