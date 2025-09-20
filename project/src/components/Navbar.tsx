import React from 'react';
import { Flag, Menu, User } from 'lucide-react';

interface NavbarProps {
  currentSection: string;
  setCurrentSection: (section: string) => void;
  onLogin: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, setCurrentSection, onLogin }) => {
  const navigationItems = [
    { id: 'home', label: 'HOME' },
    { id: 'job-seekers', label: 'JOB SEEKERS' },
    { id: 'companies', label: 'COMPANIES' },
    { id: 'about-us', label: 'ABOUT US' },
    { id: 'get-involved', label: 'GET INVOLVED' }
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setCurrentSection('home')}>
            <div className="relative mr-3">
              <Flag className="h-8 w-8 text-orange-500 animate-pulse" />
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-white to-green-500 opacity-30 rounded"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">HIRE HEROES</h1>
              <p className="text-sm text-orange-600 font-semibold">INDIA</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                  currentSection === item.id
                    ? 'text-orange-600 bg-orange-50 border-b-2 border-orange-500'
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={onLogin}
            className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-green-600 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            <User className="h-4 w-4" />
            <span className="text-sm font-medium">LOGIN</span>
          </button>

          <div className="md:hidden">
            <Menu className="h-6 w-6 text-gray-700" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;