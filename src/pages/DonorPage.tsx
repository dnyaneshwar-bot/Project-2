import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Donation } from '../types';
import { Plus, Package, Clock, MapPin, CheckCircle, XCircle, Truck } from 'lucide-react';

interface DonorPageProps {
  onNavigate: (page: string) => void;
}

export const DonorPage = ({ onNavigate }: DonorPageProps) => {
  const { user } = useAuth();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    preparedTime: '',
    bestBefore: '',
    pickupAddress: user?.address || '',
    contactNumber: user?.phone || '',
  });

  useEffect(() => {
    if (!user) {
      onNavigate('login');
      return;
    }
    loadDonations();
  }, [user, onNavigate]);

  const loadDonations = () => {
    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    const userDonations = allDonations.filter((d: Donation) => d.donorId === user?.id);
    setDonations(userDonations);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newDonation: Donation = {
      id: Math.random().toString(36).substring(7),
      donorId: user!.id,
      donorName: user!.fullName,
      foodType: formData.foodType,
      quantity: formData.quantity,
      preparedTime: formData.preparedTime,
      bestBefore: formData.bestBefore,
      pickupAddress: formData.pickupAddress,
      contactNumber: formData.contactNumber,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    allDonations.push(newDonation);
    localStorage.setItem('sharefood_donations', JSON.stringify(allDonations));

    setDonations([newDonation, ...donations]);
    setShowForm(false);
    setFormData({
      foodType: '',
      quantity: '',
      preparedTime: '',
      bestBefore: '',
      pickupAddress: user?.address || '',
      contactNumber: user?.phone || '',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-blue-100 text-blue-800';
      case 'picked_up':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5" />;
      case 'accepted':
      case 'picked_up':
        return <Truck className="h-5 w-5" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5" />;
      case 'expired':
      case 'cancelled':
        return <XCircle className="h-5 w-5" />;
      default:
        return <Package className="h-5 w-5" />;
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Donor Dashboard</h1>
          <p className="text-gray-600">
            Share your surplus food and help fight hunger in your community
          </p>
        </div>

        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors shadow-lg"
          >
            <Plus className="h-5 w-5" />
            <span className="font-semibold">New Donation</span>
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Donation</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Food Type
                  </label>
                  <select
                    required
                    value={formData.foodType}
                    onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Select food type</option>
                    <option value="Rice">Rice</option>
                    <option value="Chapati">Chapati</option>
                    <option value="Curry">Curry</option>
                    <option value="Rice & Curry">Rice & Curry</option>
                    <option value="Bread">Bread</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Packaged Food">Packaged Food</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., 10 kg, 50 plates, 20 packets"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prepared Time
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.preparedTime}
                    onChange={(e) => setFormData({ ...formData, preparedTime: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Best Before
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.bestBefore}
                    onChange={(e) => setFormData({ ...formData, bestBefore: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pickup Address
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.pickupAddress}
                    onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                >
                  Submit Donation
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">My Donations</h2>

          {donations.length === 0 ? (
            <div className="text-center py-12">
              <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No donations yet. Start making a difference!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {donations.map((donation) => (
                <div
                  key={donation.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-gray-800">{donation.foodType}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 ${getStatusColor(
                        donation.status
                      )}`}
                    >
                      {getStatusIcon(donation.status)}
                      <span className="capitalize">{donation.status.replace('_', ' ')}</span>
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4" />
                      <span>{donation.quantity}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>Best before: {new Date(donation.bestBefore).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{donation.pickupAddress}</span>
                    </div>
                  </div>

                  {donation.receiverName && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500">Accepted by</p>
                      <p className="font-medium text-gray-800">{donation.receiverName}</p>
                    </div>
                  )}

                  {donation.volunteerName && (
                    <div className="mt-2">
                      <p className="text-xs text-gray-500">Volunteer</p>
                      <p className="font-medium text-gray-800">{donation.volunteerName}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
