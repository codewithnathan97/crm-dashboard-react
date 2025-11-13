import React from 'react';
import { X, AlertTriangle, Trash2, DollarSign, TrendingUp, Calendar } from 'lucide-react';
import { Deal } from '../types';

interface DealDeleteConfirmationProps {
  deal: Deal;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

const DealDeleteConfirmation: React.FC<DealDeleteConfirmationProps> = ({
  deal,
  onConfirm,
  onCancel,
  loading = false
}) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Delete Deal</h2>
          </div>
          <button
            onClick={onCancel}
            disabled={loading}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-4">
            <p className="text-gray-600 mb-4">
              Are you sure you want to delete this deal? This action cannot be undone.
            </p>
          </div>

          {/* Deal Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{deal.title}</p>
                <p className="text-sm text-gray-500 truncate">{deal.customerName}</p>
                <p className="text-sm text-gray-500">{deal.assignedTo}</p>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="text-sm font-semibold text-gray-900">{formatCurrency(deal.value)}</p>
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                  deal.stage === 'closed-won'
                    ? 'bg-green-100 text-green-800'
                    : deal.stage === 'closed-lost'
                    ? 'bg-red-100 text-red-800'
                    : deal.stage === 'negotiation'
                    ? 'bg-orange-100 text-orange-800'
                    : deal.stage === 'proposal'
                    ? 'bg-purple-100 text-purple-800'
                    : deal.stage === 'qualification'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {deal.stage.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-4 text-xs text-gray-500">
              <div className="flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                {deal.probability}% probability
              </div>
              <div className="flex items-center">
                <Calendar className="w-3 h-3 mr-1" />
                Close: {formatDate(deal.expectedCloseDate)}
              </div>
            </div>
          </div>

          {/* Warning */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex">
              <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-yellow-800 mb-1">
                  Warning: This action is irreversible
                </h3>
                <div className="text-sm text-yellow-700">
                  <ul className="list-disc list-inside space-y-1">
                    <li>All deal data will be permanently deleted</li>
                    <li>Associated activities will lose their deal reference</li>
                    <li>This action cannot be undone</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors disabled:opacity-50 flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Deal
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealDeleteConfirmation;