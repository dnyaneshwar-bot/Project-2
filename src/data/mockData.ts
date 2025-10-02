import { Donation, ImpactStats, User } from '../types';

export const impactStats: ImpactStats = {
  totalMeals: 12847,
  wastageReduced: 8543,
  volunteersActive: 234,
  ngosServed: 56,
};

export const initializeMockData = () => {
  if (!localStorage.getItem('sharefood_users')) {
    const mockUsers: User[] = [
      {
        id: 'admin1',
        email: 'admin@sharefood.com',
        fullName: 'Admin User',
        phone: '+1234567890',
        address: '123 Admin St',
        role: 'admin',
        verified: true,
        points: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'donor1',
        email: 'donor@example.com',
        fullName: 'John Donor',
        phone: '+1234567891',
        address: '456 Donor Ave',
        role: 'donor',
        verified: true,
        points: 150,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'receiver1',
        email: 'ngo@example.com',
        fullName: 'Hope Foundation',
        phone: '+1234567892',
        address: '789 NGO Road',
        role: 'receiver',
        verified: true,
        points: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'volunteer1',
        email: 'volunteer@example.com',
        fullName: 'Sarah Volunteer',
        phone: '+1234567893',
        address: '321 Helper Lane',
        role: 'volunteer',
        verified: true,
        points: 85,
        createdAt: new Date().toISOString(),
      },
    ];

    localStorage.setItem('sharefood_users', JSON.stringify(mockUsers));
  }

  if (!localStorage.getItem('sharefood_donations')) {
    const mockDonations: Donation[] = [
      {
        id: 'don1',
        donorId: 'donor1',
        donorName: 'John Donor',
        foodType: 'Rice & Curry',
        quantity: '10 kg',
        preparedTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        bestBefore: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
        pickupAddress: '456 Donor Ave',
        contactNumber: '+1234567891',
        status: 'pending',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'don2',
        donorId: 'donor1',
        donorName: 'John Donor',
        foodType: 'Fresh Chapati',
        quantity: '50 pieces',
        preparedTime: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        bestBefore: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
        pickupAddress: '456 Donor Ave',
        contactNumber: '+1234567891',
        status: 'accepted',
        receiverId: 'receiver1',
        receiverName: 'Hope Foundation',
        volunteerId: 'volunteer1',
        volunteerName: 'Sarah Volunteer',
        createdAt: new Date().toISOString(),
      },
    ];

    localStorage.setItem('sharefood_donations', JSON.stringify(mockDonations));
  }
};
