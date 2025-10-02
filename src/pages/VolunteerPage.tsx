import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Donation, Delivery } from '../types';
import { MapPin, Package, Clock, CheckCircle, Truck, Upload, Award } from 'lucide-react';

interface VolunteerPageProps {
  onNavigate: (page: string) => void;
}

export const VolunteerPage = ({ onNavigate }: VolunteerPageProps) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'available' | 'my-deliveries'>('available');
  const [donations, setDonations] = useState<Donation[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);

  useEffect(() => {
    if (!user) {
      onNavigate('login');
      return;
    }
    loadData();
  }, [user, onNavigate]);

  const loadData = () => {
    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    const acceptedDonations = allDonations.filter(
      (d: Donation) => d.status === 'accepted' && !d.volunteerId
    );
    setDonations(acceptedDonations);

    const allDeliveries = JSON.parse(localStorage.getItem('sharefood_deliveries') || '[]');
    const userDeliveries = allDeliveries.filter((d: Delivery) => d.volunteerId === user?.id);

    const deliveriesWithDonations = userDeliveries.map((delivery: Delivery) => {
      const donation = allDonations.find((d: Donation) => d.id === delivery.donationId);
      return { ...delivery, donation };
    });

    setDeliveries(deliveriesWithDonations);
  };

  const handleAcceptTask = (donationId: string) => {
    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    const updatedDonations = allDonations.map((d: Donation) => {
      if (d.id === donationId) {
        return {
          ...d,
          volunteerId: user!.id,
          volunteerName: user!.fullName,
        };
      }
      return d;
    });
    localStorage.setItem('sharefood_donations', JSON.stringify(updatedDonations));

    const newDelivery: Delivery = {
      id: Math.random().toString(36).substring(7),
      donationId,
      volunteerId: user!.id,
      volunteerName: user!.fullName,
      status: 'assigned',
      createdAt: new Date().toISOString(),
    };

    const allDeliveries = JSON.parse(localStorage.getItem('sharefood_deliveries') || '[]');
    allDeliveries.push(newDelivery);
    localStorage.setItem('sharefood_deliveries', JSON.stringify(allDeliveries));

    loadData();
    setActiveTab('my-deliveries');
  };

  const handlePickup = (deliveryId: string) => {
    const allDeliveries = JSON.parse(localStorage.getItem('sharefood_deliveries') || '[]');
    const updatedDeliveries = allDeliveries.map((d: Delivery) => {
      if (d.id === deliveryId) {
        return {
          ...d,
          status: 'picked_up',
          pickupTime: new Date().toISOString(),
        };
      }
      return d;
    });
    localStorage.setItem('sharefood_deliveries', JSON.stringify(updatedDeliveries));

    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    const updatedDonations = allDonations.map((d: Donation) => {
      const delivery = updatedDeliveries.find((del: Delivery) => del.donationId === d.id);
      if (delivery && delivery.id === deliveryId) {
        return { ...d, status: 'picked_up' };
      }
      return d;
    });
    localStorage.setItem('sharefood_donations', JSON.stringify(updatedDonations));

    loadData();
  };

  const handleDeliver = (deliveryId: string) => {
    const allDeliveries = JSON.parse(localStorage.getItem('sharefood_deliveries') || '[]');
    const updatedDeliveries = allDeliveries.map((d: Delivery) => {
      if (d.id === deliveryId) {
        return {
          ...d,
          status: 'delivered',
          deliveryTime: new Date().toISOString(),
          proofPhotoUrl: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg',
        };
      }
      return d;
    });
    localStorage.setItem('sharefood_deliveries', JSON.stringify(updatedDeliveries));

    const allDonations = JSON.parse(localStorage.getItem('sharefood_donations') || '[]');
    const updatedDonations = allDonations.map((d: Donation) => {
      const delivery = updatedDeliveries.find((del: Delivery) => del.donationId === d.id);
      if (delivery && delivery.id === deliveryId) {
        return { ...d, status: 'delivered' };
      }
      return d;
    });
    localStorage.setItem('sharefood_donations', JSON.stringify(updatedDonations));

    loadData();
  };

  if (!user) {
    return null;
  }

  const completedDeliveries = deliveries.filter((d) => d.status === 'delivered').length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Volunteer Dashboard</h1>
          <p className="text-gray-600">Help deliver food to those in need</p>
          <div className="mt-4 flex items-center space-x-2">
            <Award className="h-6 w-6 text-yellow-500" />
            <span className="text-lg font-semibold text-gray-700">
              {completedDeliveries} Deliveries Completed
            </span>
          </div>
        </div>

        <div className="mb-6 flex space-x-4">
          <button
            onClick={() => setActiveTab('available')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'available'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Available Tasks
          </button>
          <button
            onClick={() => setActiveTab('my-deliveries')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeTab === 'my-deliveries'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            My Deliveries
          </button>
        </div>

        {activeTab === 'available' ? (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Pickup Tasks</h2>

            {donations.length === 0 ? (
              <div className="text-center py-12">
                <Truck className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No tasks available at the moment</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {donations.map((donation) => (
                  <div
                    key={donation.id}
                    className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-bold text-lg text-gray-800 mb-3">{donation.foodType}</h3>

                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center space-x-2">
                        <Package className="h-4 w-4" />
                        <span>{donation.quantity}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-gray-700">Pickup:</p>
                          <p>{donation.pickupAddress}</p>
                        </div>
                      </div>
                      {donation.receiverName && (
                        <div className="pt-2 border-t border-gray-200">
                          <p className="font-medium text-gray-700">Deliver to:</p>
                          <p>{donation.receiverName}</p>
                        </div>
                      )}
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Best before: {new Date(donation.bestBefore).toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAcceptTask(donation.id)}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Accept Task</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">My Deliveries</h2>

            {deliveries.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">
                  No deliveries yet. Accept a task to get started!
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {deliveries.map((delivery) => (
                  <div
                    key={delivery.id}
                    className={`border rounded-lg p-5 ${
                      delivery.status === 'delivered'
                        ? 'border-green-300 bg-green-50'
                        : delivery.status === 'picked_up'
                        ? 'border-purple-300 bg-purple-50'
                        : 'border-blue-300 bg-blue-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-xl text-gray-800">
                          {delivery.donation?.foodType}
                        </h3>
                        <p className="text-gray-600">{delivery.donation?.quantity}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          delivery.status === 'delivered'
                            ? 'bg-green-600 text-white'
                            : delivery.status === 'picked_up'
                            ? 'bg-purple-600 text-white'
                            : 'bg-blue-600 text-white'
                        }`}
                      >
                        {delivery.status === 'assigned'
                          ? 'ASSIGNED'
                          : delivery.status === 'picked_up'
                          ? 'PICKED UP'
                          : 'DELIVERED'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <p className="font-medium text-gray-700 mb-1">Pickup Address:</p>
                        <p className="text-gray-600">{delivery.donation?.pickupAddress}</p>
                      </div>
                      {delivery.donation?.receiverName && (
                        <div>
                          <p className="font-medium text-gray-700 mb-1">Deliver To:</p>
                          <p className="text-gray-600">{delivery.donation.receiverName}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      {delivery.pickupTime && (
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>Picked: {new Date(delivery.pickupTime).toLocaleString()}</span>
                        </div>
                      )}
                      {delivery.deliveryTime && (
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span>
                            Delivered: {new Date(delivery.deliveryTime).toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>

                    {delivery.status === 'assigned' && (
                      <button
                        onClick={() => handlePickup(delivery.id)}
                        className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold flex items-center space-x-2"
                      >
                        <Truck className="h-4 w-4" />
                        <span>Mark as Picked Up</span>
                      </button>
                    )}

                    {delivery.status === 'picked_up' && (
                      <button
                        onClick={() => handleDeliver(delivery.id)}
                        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center space-x-2"
                      >
                        <Upload className="h-4 w-4" />
                        <span>Mark as Delivered</span>
                      </button>
                    )}

                    {delivery.status === 'delivered' && delivery.proofPhotoUrl && (
                      <div className="mt-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Delivery Proof:</p>
                        <img
                          src={delivery.proofPhotoUrl}
                          alt="Delivery proof"
                          className="rounded-lg max-h-48 object-cover"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
