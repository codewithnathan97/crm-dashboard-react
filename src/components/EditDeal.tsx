import React, { useState, useEffect } from 'react';
import { X, DollarSign, TrendingUp, Calendar, User, Building2, Save } from 'lucide-react';
import { Deal, Customer } from '../types';

interface EditDealProps {
  deal: Deal;
  customers: Customer[];
  onSave: (deal: Deal) => void;
  onCancel: () => void;
  loading?: boolean;
}

interface FormData {
  title: string;
  value: string;
  stage: Deal['stage'];
  probability: string;
  customerId: string;
  expectedCloseDate: string;
  assignedTo: string;
}

interface FormErrors {
  title?: string;
  value?: string;
  probability?: string;
  customerId?: string;
  expectedCloseDate?: string;
  assignedTo?: string;
}

const EditDeal: React.FC<EditDealProps> = ({ deal, customers, onSave, onCancel, loading = false }) => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    value: '',
    stage: 'prospecting',
    probability: '',
    customerId: '',
    expectedCloseDate: '',
    assignedTo: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});

  // Initialize form data when deal prop changes
  useEffect(() => {
    if (deal) {
      setFormData({
        title: deal.title,
        value: deal.value.toString(),
        stage: deal.stage,
        probability: deal.probability.toString(),
        customerId: deal.customerId,
        expectedCloseDate: deal.expectedCloseDate,
        assignedTo: deal.assignedTo
      });
    }
  }, [deal]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Deal title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    // Value validation
    if (!formData.value.trim()) {
      newErrors.value = 'Deal value is required';
    } else if (isNaN(Number(formData.value)) || Number(formData.value) <= 0) {
      newErrors.value = 'Please enter a valid positive number';
    }

    // Probability validation
    if (!formData.probability.trim()) {
      newErrors.probability = 'Probability is required';
    } else {
      const prob = Number(formData.probability);
      if (isNaN(prob) || prob < 0 || prob > 100) {
        newErrors.probability = 'Probability must be between 0 and 100';
      }
    }

    // Customer validation
    if (!formData.customerId) {
      newErrors.customerId = 'Please select a customer';
    }

    // Expected close date validation
    if (!formData.expectedCloseDate) {
      newErrors.expectedCloseDate = 'Expected close date is required';
    } else {
      const selectedDate = new Date(formData.expectedCloseDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today && formData.stage !== 'closed-won' && formData.stage !== 'closed-lost') {
        newErrors.expectedCloseDate = 'Close date cannot be in the past for open deals';
      }
    }

    // Assigned to validation
    if (!formData.assignedTo.trim()) {
      newErrors.assignedTo = 'Assignee is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const selectedCustomer = customers.find(c => c.id === formData.customerId);
    if (!selectedCustomer) {
      setErrors({ customerId: 'Selected customer not found' });
      return;
    }

    const updatedDeal: Deal = {
      ...deal,
      title: formData.title.trim(),
      value: Number(formData.value),
      stage: formData.stage,
      probability: Number(formData.probability),
      customerId: formData.customerId,
      customerName: selectedCustomer.name,
      expectedCloseDate: formData.expectedCloseDate,
      assignedTo: formData.assignedTo.trim()
    };

    onSave(updatedDeal);
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const getStageDescription = (stage: Deal['stage']) => {
    const descriptions = {
      prospecting: 'Initial contact and interest identified',
      qualification: 'Evaluating needs and budget',
      proposal: 'Proposal submitted to customer',
      negotiation: 'Terms and pricing being discussed',
      'closed-won': 'Deal successfully closed',
      'closed-lost': 'Deal lost to competitor or cancelled'
    };
    return descriptions[stage];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Edit Deal</h2>
            <p className="text-gray-600 mt-1">
              Update deal information for {deal.title}
            </p>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Deal Info Banner */}
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">{deal.title}</div>
                <div className="text-sm text-gray-500">{formatCurrency(deal.value)}</div>
              </div>
            </div>
            <div className="text-right text-sm text-gray-600">
              <div>Created: {formatDate(deal.createdAt)}</div>
              <div>Probability: {deal.probability}%</div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Deal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
              Deal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Title */}
              <div className="md:col-span-2">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Deal Title *
                </label>
                <input
                  type="text"
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.title ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Q1 Software License Renewal"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                )}
              </div>

              {/* Value */}
              <div>
                <label htmlFor="value" className="block text-sm font-medium text-gray-700 mb-2">
                  Deal Value (USD) *
                </label>
                <div className="relative">
                  <DollarSign className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="number"
                    id="value"
                    min="0"
                    step="1"
                    value={formData.value}
                    onChange={(e) => handleInputChange('value', e.target.value)}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.value ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="0"
                  />
                </div>
                {errors.value && (
                  <p className="mt-1 text-sm text-red-600">{errors.value}</p>
                )}
              </div>

              {/* Probability */}
              <div>
                <label htmlFor="probability" className="block text-sm font-medium text-gray-700 mb-2">
                  Win Probability (%) *
                </label>
                <div className="relative">
                  <TrendingUp className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="number"
                    id="probability"
                    min="0"
                    max="100"
                    value={formData.probability}
                    onChange={(e) => handleInputChange('probability', e.target.value)}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.probability ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="25"
                  />
                </div>
                {errors.probability && (
                  <p className="mt-1 text-sm text-red-600">{errors.probability}</p>
                )}
              </div>

              {/* Stage */}
              <div>
                <label htmlFor="stage" className="block text-sm font-medium text-gray-700 mb-2">
                  Deal Stage *
                </label>
                <select
                  id="stage"
                  value={formData.stage}
                  onChange={(e) => handleInputChange('stage', e.target.value as Deal['stage'])}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="prospecting">Prospecting</option>
                  <option value="qualification">Qualification</option>
                  <option value="proposal">Proposal</option>
                  <option value="negotiation">Negotiation</option>
                  <option value="closed-won">Closed Won</option>
                  <option value="closed-lost">Closed Lost</option>
                </select>
                <p className="mt-1 text-xs text-gray-500">
                  {getStageDescription(formData.stage)}
                </p>
              </div>

              {/* Expected Close Date */}
              <div>
                <label htmlFor="expectedCloseDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Expected Close Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    id="expectedCloseDate"
                    value={formData.expectedCloseDate}
                    onChange={(e) => handleInputChange('expectedCloseDate', e.target.value)}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.expectedCloseDate ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.expectedCloseDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.expectedCloseDate}</p>
                )}
              </div>
            </div>
          </div>

          {/* Customer & Assignment */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Building2 className="w-5 h-5 mr-2 text-green-600" />
              Customer & Assignment
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Customer */}
              <div>
                <label htmlFor="customerId" className="block text-sm font-medium text-gray-700 mb-2">
                  Customer *
                </label>
                <select
                  id="customerId"
                  value={formData.customerId}
                  onChange={(e) => handleInputChange('customerId', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.customerId ? 'border-red-300' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a customer...</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name} - {customer.company}
                    </option>
                  ))}
                </select>
                {errors.customerId && (
                  <p className="mt-1 text-sm text-red-600">{errors.customerId}</p>
                )}
              </div>

              {/* Assigned To */}
              <div>
                <label htmlFor="assignedTo" className="block text-sm font-medium text-gray-700 mb-2">
                  Assigned To *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    id="assignedTo"
                    value={formData.assignedTo}
                    onChange={(e) => handleInputChange('assignedTo', e.target.value)}
                    className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.assignedTo ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="e.g., John Smith"
                  />
                </div>
                {errors.assignedTo && (
                  <p className="mt-1 text-sm text-red-600">{errors.assignedTo}</p>
                )}
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDeal;