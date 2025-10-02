import { TrendingUp, Users, Award, Heart } from 'lucide-react';
import { StatCounter } from '../components/StatCounter';
import { impactStats } from '../data/mockData';

export const ImpactPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Our Impact</h1>
          <p className="text-xl text-center max-w-3xl mx-auto">
            Together, we're making a real difference in fighting hunger and reducing food waste.
            Every meal counts, and every contribution matters.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <StatCounter end={impactStats.totalMeals} suffix="+" label="Meals Donated" />
            </div>
            <div className="text-center">
              <StatCounter end={impactStats.wastageReduced} suffix=" kg" label="Food Waste Saved" />
            </div>
            <div className="text-center">
              <StatCounter end={impactStats.volunteersActive} suffix="+" label="Active Volunteers" />
            </div>
            <div className="text-center">
              <StatCounter end={impactStats.ngosServed} suffix="+" label="NGOs & Organizations" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Making a Difference Together
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Heart className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Lives Changed</h3>
              <p className="text-gray-600 leading-relaxed">
                Every meal donated helps families in need. Our platform has helped feed thousands of
                people, ensuring no one goes to bed hungry. Your generosity is transforming lives
                and building stronger communities.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Environmental Impact</h3>
              <p className="text-gray-600 leading-relaxed">
                By reducing food waste, we're also helping the environment. Every kilogram of food
                saved from landfills reduces greenhouse gas emissions and conserves resources used
                in food production.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Community Building</h3>
              <p className="text-gray-600 leading-relaxed">
                ShareFood brings together donors, volunteers, and NGOs to create a compassionate
                community. Through collaboration, we're building networks of care that extend beyond
                food donation.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-purple-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Recognition & Growth</h3>
              <p className="text-gray-600 leading-relaxed">
                Our gamification system rewards active contributors, encouraging sustained
                engagement. Top donors and volunteers earn badges and recognition, inspiring others
                to join the movement.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Success Stories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="border border-gray-200 rounded-xl p-6">
              <img
                src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Community meal"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Feeding 100 Children Daily
              </h3>
              <p className="text-gray-600 text-sm">
                Hope Foundation now receives regular donations through ShareFood, providing
                nutritious meals to 100 children every day at their shelter.
              </p>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <img
                src="https://images.pexels.com/photos/6646971/pexels-photo-6646971.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Volunteer delivery"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Volunteer Heroes
              </h3>
              <p className="text-gray-600 text-sm">
                Our dedicated volunteers have completed over 500 deliveries, ensuring food reaches
                those who need it most, fresh and on time.
              </p>
            </div>

            <div className="border border-gray-200 rounded-xl p-6">
              <img
                src="https://images.pexels.com/photos/6646957/pexels-photo-6646957.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Community gathering"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Zero Waste Initiative
              </h3>
              <p className="text-gray-600 text-sm">
                Local restaurants partnering with ShareFood have reduced their food waste by 80%
                while helping feed the community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Be Part of the Solution
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Your contribution, no matter how small, creates ripples of positive change. Join us in
            the fight against hunger and food waste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-orange-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
              Start Donating
            </button>
            <button className="px-8 py-4 bg-green-600 text-white rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg">
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
