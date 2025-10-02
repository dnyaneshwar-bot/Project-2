import { Heart, Users, Award, TrendingUp, HandHeart, UserPlus } from 'lucide-react';
import { FeatureCard } from '../components/FeatureCard';
import { StatCounter } from '../components/StatCounter';
import { impactStats } from '../data/mockData';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage = ({ onNavigate }: HomePageProps) => {
  return (
    <div className="min-h-screen">
      <section
        className="relative bg-cover bg-center h-[600px] flex items-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">ShareFood</h1>
          <p className="text-2xl md:text-3xl mb-4 font-medium">
            Don't Waste, Donate – Together Against Hunger
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            Connecting generous donors with those in need. Join our community to make a real
            difference in fighting hunger and reducing food waste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('donor')}
              className="px-8 py-4 bg-orange-500 text-white rounded-lg text-lg font-semibold hover:bg-orange-600 transition-colors shadow-lg"
            >
              Donate Food
            </button>
            <button
              onClick={() => onNavigate('receiver')}
              className="px-8 py-4 bg-green-600 text-white rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              Request Food
            </button>
            <button
              onClick={() => onNavigate('volunteer')}
              className="px-8 py-4 bg-white text-green-700 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Connecting Communities, Fighting Hunger
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              ShareFood bridges the gap between those who have surplus food and those who need it
              most, while reducing food waste and building stronger communities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Heart}
              title="More Charity, Better Lives"
              description="Every meal donated brings hope and nourishment to families in need. Your generosity can change lives and build healthier communities."
              iconColor="text-red-500"
              bgColor="bg-red-50"
            />
            <FeatureCard
              icon={Users}
              title="How to Become a Volunteer"
              description="Join our network of dedicated volunteers. Pick up surplus food and deliver it to those who need it most. Make a direct impact in your community."
              iconColor="text-blue-500"
              bgColor="bg-blue-50"
            />
            <FeatureCard
              icon={Award}
              title="Help Feed Hungry Children"
              description="Children are our future. Your donations help ensure no child goes to bed hungry. Together, we can provide nutritious meals to growing minds."
              iconColor="text-orange-500"
              bgColor="bg-orange-50"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter end={impactStats.totalMeals} suffix="+" label="Meals Donated" />
            <StatCounter end={impactStats.wastageReduced} suffix=" kg" label="Food Waste Saved" />
            <StatCounter end={impactStats.volunteersActive} suffix="+" label="Active Volunteers" />
            <StatCounter end={impactStats.ngosServed} suffix="+" label="NGOs & Organizations" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">
              Simple steps to make a difference in your community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <HandHeart className="h-10 w-10 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">1. Donate</h3>
              <p className="text-gray-600">
                List your surplus food with details. We'll connect you with those who need it.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">2. Connect</h3>
              <p className="text-gray-600">
                Our volunteers pick up the food and deliver it to verified NGOs and families.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-10 w-10 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">3. Impact</h3>
              <p className="text-gray-600">
                Track your impact and earn recognition. Every meal counts toward fighting hunger.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            We Believe Together We Can Save More Lives With You
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of donors, volunteers, and organizations making a real difference every
            day. Your contribution, no matter how small, helps fight hunger in our communities.
          </p>
          <button
            onClick={() => onNavigate('login')}
            className="px-8 py-4 bg-white text-orange-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg inline-flex items-center space-x-2"
          >
            <UserPlus className="h-6 w-6" />
            <span>Get Started Today</span>
          </button>
        </div>
      </section>
    </div>
  );
};
