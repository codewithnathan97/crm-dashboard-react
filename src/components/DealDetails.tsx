import React from 'react';
import { X, DollarSign, TrendingUp, Calendar, User, Building2, Clock, Edit, Trash2, Activity, Target } from 'lucide-react';
import { Deal, Customer, Activity as ActivityType } from '../types';

interface DealDetailsProps {
  deal: Deal;
  customer?: Customer;
  activities?: ActivityType[];
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

const DealDetails: React.FC<DealDetailsProps> = ({
  deal,
  customer,
  activities = [],
  onEdit,
  onDelete,
  onClose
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

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStageBadge = (stage: Deal['stage']) => {
    const stageConfig = {
      prospecting: { color: 'bg-blue-100 text-blue-800', text: 'Prospecting' },
      qualification: { color: 'bg-yellow-100 text-yellow-800', text: 'Qualification' },
      proposal: { color: 'bg-purple-100 text-purple-800', text: 'Proposal' },
      negotiation: { color: 'bg-orange-100 text-orange-800', text: 'Negotiation' },
      'closed-won': { color: 'bg-green-100 text-green-800', text: 'Closed Won' },
      'closed-lost': { color: 'bg-red-100 text-red-800', text: 'Closed Lost' }
    };

    const config = stageConfig[stage];
    return (
      <span className={`px-3 py-1 text-sm font-medium rounded-full ${config.color}`}>
        {config.text}
      </span>
    );
  };

  const getActivityIcon = (type: string) => {
    const iconClass = "w-4 h-4";
    switch (type) {
      case 'call':
        return <Activity className={`${iconClass} text-blue-500`} />;
      case 'email':
        return <Activity className={`${iconClass} text-green-500`} />;
      case 'meeting':
        return <Calendar className={`${iconClass} text-purple-500`} />;
      case 'deal-created':
        return <DollarSign className={`${iconClass} text-orange-500`} />;
      case 'deal-won':
        return <Target className={`${iconClass} text-green-600`} />;
      case 'deal-lost':
        return <Target className={`${iconClass} text-red-500`} />;
      default:
        return <Activity className={`${iconClass} text-gray-500`} />;
    }
  };

  const dealActivities = activities.filter(activity => activity.dealId === deal.id);
  const recentActivities = dealActivities
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const getDaysUntilClose = () => {
    const today = new Date();
    const closeDate = new Date(deal.expectedCloseDate);
    const diffTime = closeDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilClose = getDaysUntilClose();
  const isOverdue = daysUntilClose < 0 && !['closed-won', 'closed-lost'].includes(deal.stage);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{deal.title}</h2>
              <p className="text-gray-600 flex items-center mt-1">
                <Building2 className="w-4 h-4 mr-1" />
                {deal.customerName}
              </p>
              <div className="mt-2">{getStageBadge(deal.stage)}</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onEdit}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit Deal"
            >
              <Edit className="w-5 h-5" />
            </button>
            <button
              onClick={onDelete}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete Deal"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Deal Information */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
              Deal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Deal Value</p>
                    <p className="text-gray-900 font-semibold">{formatCurrency(deal.value)}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Win Probability</p>
                    <p className="text-gray-900">{deal.probability}%</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <User className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Assigned To</p>
                    <p className="text-gray-900">{deal.assignedTo}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Expected Close Date</p>
                    <p className={`text-gray-900 ${isOverdue ? 'text-red-600 font-semibold' : ''}`}>
                      {formatDate(deal.expectedCloseDate)}
                      {isOverdue && ` (${Math.abs(daysUntilClose)} days overdue)`}
                      {!isOverdue && daysUntilClose > 0 && ` (${daysUntilClose} days remaining)`}
                      {daysUntilClose === 0 && ' (Due today)'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Created</p>
                    <p className="text-gray-900">{formatDate(deal.createdAt)}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Target className="w-4 h-4 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500">Stage</p>
                    <p className="text-gray-900 capitalize">{deal.stage.replace('-', ' ')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          {customer && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Building2 className="w-5 h-5 mr-2 text-green-600" />
                Customer Information
              </h3>
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {customer.avatar ? (
                    <img
                      className="w-12 h-12 rounded-full object-cover"
                      src={customer.avatar}
                      alt={customer.name}
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-white">
                        {customer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-medium text-gray-900">{customer.name}</h4>
                  <p className="text-gray-600">{customer.company}</p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>{customer.email}</span>
                    <span>{customer.phone}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Customer Value</p>
                  <p className="font-semibold text-gray-900">{formatCurrency(customer.value)}</p>
                </div>
              </div>
            </div>
          )}

          {/* Deal Progress */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
              Deal Progress
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Win Probability</span>
                  <span>{deal.probability}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${deal.probability}%` }}
                  ></div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <p className="text-lg font-bold text-blue-600">{deal.probability}%</p>
                  <p className="text-xs text-blue-600">Probability</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <p className="text-lg font-bold text-green-600">{formatCurrency(deal.value)}</p>
                  <p className="text-xs text-green-600">Deal Value</p>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <p className="text-lg font-bold text-orange-600">
                    {isOverdue ? Math.abs(daysUntilClose) : daysUntilClose}
                  </p>
                  <p className="text-xs text-orange-600">
                    {isOverdue ? 'Days Overdue' : 'Days Remaining'}
                  </p>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <p className="text-lg font-bold text-purple-600 capitalize">
                    {deal.stage.replace('-', ' ')}
                  </p>
                  <p className="text-xs text-purple-600">Current Stage</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-purple-600" />
              Recent Activity
            </h3>
            {recentActivities.length > 0 ? (
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-shrink-0 mt-1">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-xs text-gray-500">{activity.assignedTo}</span>
                      </div>
                    </div>
                    <div className="flex-shrink-0 text-xs text-gray-400">
                      {formatTime(activity.createdAt)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Activity className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Recent Activity</h4>
                <p className="text-gray-500">No activities recorded for this deal yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealDetails;