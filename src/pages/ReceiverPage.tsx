import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Donation, Requirement } from '../types';
import { Plus, Users, Clock, MapPin, Package, CheckCircle, XCircle } from 'lucide-react';

interface ReceiverPageProps {
  onNavigate: (page: string) => void;
}

export const ReceiverPage = ({ onNavigate }: ReceiverPageProps) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'browse' | 'requirements'>('browse');
  const [donations, setDonations] = useState<Donation[]>([]);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [showReqForm, setShowReqForm] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    peopleCount: '',
    requiredBy: '',
  });

  useEffect(() => {
    if (!user) {
      onNavigate('login');
      return;
    }
    loadData();
  }, [user, onNavigate]);

  const loadData = () => {
    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    const availableDonations = allDonations.filter(
      (d: Donation) => d.status === 'pending' || d.status === 'accepted'
    );
    setDonations(availableDonations);

    const allRequirements = JSON.parse(localStorage.getItem('sharefood_requirements') || '[]');
    const userReqs = allRequirements.filter((r: Requirement) => r.receiverId === user?.id);
    setRequirements(userReqs);
  };

  const handleSubmitRequirement = (e: React.FormEvent) => {
    e.preventDefault();

    const newRequirement: Requirement = {
      id: Math.random().toString(36).substring(7),
      receiverId: user!.id,
      receiverName: user!.fullName,
      description: formData.description,
      peopleCount: parseInt(formData.peopleCount),
      requiredBy: formData.requiredBy,
      status: 'open',
      createdAt: new Date().toISOString(),
    };

    const allReqs = JSON.parse(localStorage.getItem('sharefood_requirements') || '[]');
    allReqs.push(newRequirement);
    localStorage.setItem('sharefood_requirements', JSON.stringify(allReqs));

    setRequirements([newRequirement, ...requirements]);
    setShowReqForm(false);
    setFormData({ description: '', peopleCount: '', requiredBy: '' });
  };

  const handleAcceptDonation = (donationId: string) => {
    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    const updatedDonations = allDonations.map((d: Donation) => {
      if (d.id === donationId && d.status === 'pending') {
        return {
          ...d,
          status: 'accepted',
          receiverId: user!.id,
          receiverName: user!.fullName,
        };
      }
      return d;
    });

    localStorage.setItem('sharefood_donations', JSON.stringify(updatedDonations));
    loadData();
  };

  const isExpired = (bestBefore: string) => {
    return new Date(bestBefore) < new Date();
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Receiver Dashboard</h1>
          <p className="text-gray-600">
            Browse available food donations and post your requirements
          </p>
        </div>

        <div className="mb-6 flex space-x-4">
          <button
            onClick={() => setActiveTab('browse')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'browse'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Browse Donations
          </button>
          <button
            onClick={() => setActiveTab('requirements')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'requirements'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            My Requirements
          </button>
        </div>

        {activeTab === 'browse' ? (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Donations</h2>

            {donations.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No donations available at the moment</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {donations.map((donation) => {
                  const expired = isExpired(donation.bestBefore);
                  return (
                    <div
                      key={donation.id}
                      className={`border rounded-lg p-5 hover:shadow-md transition-shadow ${
                        expired
                          ? 'border-red-300 bg-red-50'
                          : donation.status === 'accepted'
                          ? 'border-blue-300 bg-blue-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-lg text-gray-800">{donation.foodType}</h3>
                        {expired && (
                          <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                            Expired
                          </span>
                        )}
                      </div>

                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <div className="flex items-center space-x-2">
                          <Package className="h-4 w-4" />
                          <span>{donation.quantity}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4" />
                          <span>Donor: {donation.donorName}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span
                            className={expired ? 'text-red-600 font-medium' : ''}
                          >
                            Best before: {new Date(donation.bestBefore).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{donation.pickupAddress}</span>
                        </div>
                      </div>

                      {donation.status === 'pending' && !expired ? (
                        <button
                          onClick={() => handleAcceptDonation(donation.id)}
                          className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                        >
                          <CheckCircle className="h-4 w-4" />
                          <span>Accept Donation</span>
                        </button>
                      ) : donation.status === 'accepted' ? (
                        <div className="w-full px-4 py-2 bg-blue-100 text-blue-800 rounded-lg text-center font-semibold">
                          {donation.receiverId === user.id
                            ? 'Accepted by you'
                            : `Accepted by ${donation.receiverName}`}
                        </div>
                      ) : (
                        <div className="w-full px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-center font-semibold flex items-center justify-center space-x-2">
                          <XCircle className="h-4 w-4" />
                          <span>Not Available</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <button
                onClick={() => setShowReqForm(!showReqForm)}
                className="flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors shadow-lg"
              >
                <Plus className="h-5 w-5" />
                <span className="font-semibold">Post Requirement</span>
              </button>
            </div>

            {showReqForm && (
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Post Food Requirement</h2>
                <form onSubmit={handleSubmitRequirement} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="e.g., Food needed for 30 children at our shelter"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Number of People
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        placeholder="30"
                        value={formData.peopleCount}
                        onChange={(e) =>
                          setFormData({ ...formData, peopleCount: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Required By
                      </label>
                      <input
                        type="datetime-local"
                        required
                        value={formData.requiredBy}
                        onChange={(e) => setFormData({ ...formData, requiredBy: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                    >
                      Post Requirement
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReqForm(false)}
                      className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">My Requirements</h2>

              {requirements.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">
                    No requirements posted yet. Create one to let donors know what you need!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {requirements.map((req) => (
                    <div
                      key={req.id}
                      className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <p className="text-gray-700 flex-1">{req.description}</p>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ml-4 ${
                            req.status === 'open'
                              ? 'bg-green-100 text-green-800'
                              : req.status === 'fulfilled'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {req.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="flex items-center space-x-6 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4" />
                          <span>{req.peopleCount} people</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>
                            Required by: {new Date(req.requiredBy).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
