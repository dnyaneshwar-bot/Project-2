export type UserRole = 'donor' | 'receiver' | 'volunteer' | 'admin';

export type DonationStatus = 'pending' | 'accepted' | 'picked_up' | 'delivered' | 'expired' | 'cancelled';

export type DeliveryStatus = 'assigned' | 'picked_up' | 'delivered';

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  address: string;
  role: UserRole;
  verified: boolean;
  points: number;
  createdAt: string;
}

export interface Donation {
  id: string;
  donorId: string;
  donorName: string;
  foodType: string;
  quantity: string;
  preparedTime: string;
  bestBefore: string;
  pickupAddress: string;
  contactNumber: string;
  status: DonationStatus;
  receiverId?: string;
  receiverName?: string;
  volunteerId?: string;
  volunteerName?: string;
  createdAt: string;
}

export interface Requirement {
  id: string;
  receiverId: string;
  receiverName: string;
  description: string;
  peopleCount: number;
  requiredBy: string;
  status: 'open' | 'fulfilled' | 'closed';
  createdAt: string;
}

export interface Delivery {
  id: string;
  donationId: string;
  volunteerId: string;
  volunteerName: string;
  pickupTime?: string;
  deliveryTime?: string;
  proofPhotoUrl?: string;
  status: DeliveryStatus;
  donation?: Donation;
  createdAt: string;
}

export interface Feedback {
  id: string;
  donationId: string;
  fromUserId: string;
  toUserId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface Badge {
  id: string;
  userId: string;
  badgeType: string;
  earnedAt: string;
}

export interface ImpactStats {
  totalMeals: number;
  wastageReduced: number;
  volunteersActive: number;
  ngosServed: number;
}
