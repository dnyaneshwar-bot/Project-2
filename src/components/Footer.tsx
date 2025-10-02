import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-green-800 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 fill-orange-500 text-orange-500" />
              <span className="text-2xl font-bold">ShareFood</span>
            </div>
            <p className="text-green-100 text-sm">
              Connecting donors, NGOs, and volunteers to fight hunger and reduce food waste.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-green-100">
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">How It Works</li>
              <li className="hover:text-white cursor-pointer">Success Stories</li>
              <li className="hover:text-white cursor-pointer">FAQ</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Get Involved</h3>
            <ul className="space-y-2 text-sm text-green-100">
              <li className="hover:text-white cursor-pointer">Become a Donor</li>
              <li className="hover:text-white cursor-pointer">Register as NGO</li>
              <li className="hover:text-white cursor-pointer">Volunteer With Us</li>
              <li className="hover:text-white cursor-pointer">Partner Organizations</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-green-100">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contact@sharefood.org</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>123 Charity Lane, City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-700 mt-8 pt-8 text-center text-sm text-green-100">
          <p>&copy; 2025 ShareFood. All rights reserved. Together Against Hunger.</p>
        </div>
      </div>
    </footer>
  );
};
