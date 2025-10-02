import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Donation } from '../types';
import { Users, Package, TrendingUp, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface AdminPageProps {
  onNavigate: (page: string) => void;
}

export const AdminPage = ({ onNavigate }: AdminPageProps) => {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [activeTab, setActiveTab] = useState<'users' | 'donations' | 'stats'>('stats');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      onNavigate('home');
      return;
    }
    loadData();
  }, [user, onNavigate]);

  const loadData = () => {
    const allUsers = JSON.parse(localStorage.getItem('sharefood_users') || '[]');
    setUsers(allUsers);

    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    setDonations(allDonations);
  };

  const handleVerifyUser = (userId: string) => {
    const allUsers = JSON.parse(localStorage.getItem('sharefood_users') || '[]');
    const updatedUsers = allUsers.map((u: User) => {
      if (u.id === userId) {
        return { ...u, verified: true };
      }
      return u;
    });
    localStorage.setItem('sharefood_users', JSON.stringify(updatedUsers));
    loadData();
  };

  const handleRejectUser = (userId: string) => {
    const allUsers = JSON.parse(localStorage.getItem('sharefood_users') || '[]');
    const updatedUsers = allUsers.map((u: User) => {
      if (u.id === userId) {
        return { ...u, verified: false };
      }
      return u;
    });
    localStorage.setItem('sharefood_users', JSON.stringify(updatedUsers));
    loadData();
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  const pendingUsers = users.filter((u) => !u.verified && u.role !== 'admin');
  const verifiedUsers = users.filter((u) => u.verified && u.role !== 'admin');
  const expiredDonations = donations.filter(
    (d) => new Date(d.bestBefore) < new Date() && d.status !== 'delivered'
  );
  const activeDonations = donations.filter((d) => d.status !== 'delivered' && d.status !== 'expired');
  const deliveredDonations = donations.filter((d) => d.status === 'delivered');

  const donorCount = users.filter((u) => u.role === 'donor').length;
  const receiverCount = users.filter((u) => u.role === 'receiver').length;
  const volunteerCount = users.filter((u) => u.role === 'volunteer').length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor and manage the ShareFood platform</p>
        </div>

        <div className="mb-6 flex space-x-4">
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'stats'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Statistics
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'users'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            User Management
          </button>
          <button
            onClick={() => setActiveTab('donations')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'donations'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Donations Monitor
          </button>
        </div>

        {activeTab === 'stats' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-12 w-12 text-orange-500" />
                  <span className="text-3xl font-bold text-gray-800">{donorCount}</span>
                </div>
                <p className="text-gray-600 font-medium">Total Donors</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-12 w-12 text-blue-500" />
                  <span className="text-3xl font-bold text-gray-800">{receiverCount}</span>
                </div>
                <p className="text-gray-600 font-medium">NGOs / Receivers</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-12 w-12 text-purple-500" />
                  <span className="text-3xl font-bold text-gray-800">{volunteerCount}</span>
                </div>
                <p className="text-gray-600 font-medium">Volunteers</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <Package className="h-12 w-12 text-green-500" />
                  <span className="text-3xl font-bold text-gray-800">{donations.length}</span>
                </div>
                <p className="text-gray-600 font-medium">Total Donations</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <TrendingUp className="h-8 w-8 text-blue-500" />
                  <h3 className="text-xl font-bold text-gray-800">Active Donations</h3>
                </div>
                <p className="text-4xl font-bold text-blue-600 mb-2">{activeDonations.length}</p>
                <p className="text-gray-600 text-sm">Currently in progress</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                  <h3 className="text-xl font-bold text-gray-800">Delivered</h3>
                </div>
                <p className="text-4xl font-bold text-green-600 mb-2">
                  {deliveredDonations.length}
                </p>
                <p className="text-gray-600 text-sm">Successfully completed</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <AlertCircle className="h-8 w-8 text-red-500" />
                  <h3 className="text-xl font-bold text-gray-800">Expired</h3>
                </div>
                <p className="text-4xl font-bold text-red-600 mb-2">{expiredDonations.length}</p>
                <p className="text-gray-600 text-sm">Needs attention</p>
              </div>
            </div>

            {pendingUsers.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mt-8">
                <div className="flex items-center space-x-3 mb-4">
                  <AlertCircle className="h-6 w-6 text-yellow-600" />
                  <h3 className="text-lg font-bold text-yellow-800">Pending Verifications</h3>
                </div>
                <p className="text-yellow-700">
                  {pendingUsers.length} user(s) waiting for verification. Check User Management tab.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            {pendingUsers.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Pending Verifications</h2>
                <div className="space-y-4">
                  {pendingUsers.map((u) => (
                    <div
                      key={u.id}
                      className="border border-yellow-200 bg-yellow-50 rounded-lg p-4 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">{u.fullName}</p>
                        <p className="text-sm text-gray-600">{u.email}</p>
                        <p className="text-sm text-gray-600">
                          Role: <span className="font-medium capitalize">{u.role}</span> | Phone:{' '}
                          {u.phone}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleVerifyUser(u.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4" />
                          <span>Verify</span>
                        </button>
                        <button
                          onClick={() => handleRejectUser(u.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                        >
                          <XCircle className="h-4 w-4" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Verified Users</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Points
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {verifiedUsers.map((u) => (
                      <tr key={u.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="font-medium text-gray-900">{u.fullName}</p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {u.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 capitalize">
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {u.points}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            Verified
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'donations' && (
          <div>
            {expiredDonations.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-2xl font-bold text-red-600 mb-6">Expired Donations</h2>
                <div className="space-y-4">
                  {expiredDonations.map((d) => (
                    <div
                      key={d.id}
                      className="border border-red-200 bg-red-50 rounded-lg p-4"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-gray-800">{d.foodType}</p>
                          <p className="text-sm text-gray-600">Donor: {d.donorName}</p>
                          <p className="text-sm text-gray-600">Quantity: {d.quantity}</p>
                          <p className="text-sm text-red-600 font-medium">
                            Expired: {new Date(d.bestBefore).toLocaleString()}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-600 text-white">
                          EXPIRED
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">All Donations</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Food
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Donor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quantity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Best Before
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {donations.map((d) => {
                      const expired = new Date(d.bestBefore) < new Date();
                      return (
                        <tr key={d.id} className={expired ? 'bg-red-50' : ''}>
                          <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                            {d.foodType}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {d.donorName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {d.quantity}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                d.status === 'delivered'
                                  ? 'bg-green-100 text-green-800'
                                  : d.status === 'picked_up'
                                  ? 'bg-purple-100 text-purple-800'
                                  : d.status === 'accepted'
                                  ? 'bg-blue-100 text-blue-800'
                                  : expired
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {expired && d.status !== 'delivered'
                                ? 'EXPIRED'
                                : d.status.toUpperCase().replace('_', ' ')}
                            </span>
                          </td>
                          <td
                            className={`px-6 py-4 whitespace-nowrap text-sm ${
                              expired ? 'text-red-600 font-medium' : 'text-gray-600'
                            }`}
                          >
                            {new Date(d.bestBefore).toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
