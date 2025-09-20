import React from 'react';
import { ArrowRight, Users, Building, Heart, Handshake } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-500 via-orange-400 to-green-600 min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-green-300 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-10 w-16 h-16 bg-orange-300 rounded-full animate-ping"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <div className="mb-8 animate-fadeIn">
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <div className="w-24 h-16 bg-gradient-to-b from-orange-500 via-white to-green-500 rounded-lg shadow-2xl transform rotate-3 animate-pulse"></div>
                <div className="absolute inset-0 w-24 h-16 bg-gradient-to-b from-orange-600 via-blue-500 to-green-600 rounded-lg opacity-70 transform -rotate-3 animate-pulse delay-500"></div>
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold mb-4 animate-slideInFromLeft">
              HIRE HEROES
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold text-yellow-300 animate-slideInFromRight">
              INDIA
            </h2>
          </div>

          <p className="text-xl md:text-2xl mb-8 animate-fadeInUp opacity-90">
            Empowering Indian Military Heroes in Their Civilian Career Journey
          </p>

          <button
            onClick={onGetStarted}
            className="group bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold shadow-2xl transform hover:scale-110 transition-all duration-300 flex items-center mx-auto animate-bounceIn"
          >
            BEGIN YOUR MISSION
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        {/* Floating Military Graphics */}
        <div className="absolute top-10 right-10 animate-float">
          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl">🎖️</span>
          </div>
        </div>
        <div className="absolute bottom-20 left-10 animate-float delay-1000">
          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-xl">⭐</span>
          </div>
        </div>
      </div>

      {/* Quick Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">100K+</h3>
              <p className="text-gray-600">Heroes Placed</p>
            </div>
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl">
                <Building className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">5K+</h3>
              <p className="text-gray-600">Partner Companies</p>
            </div>
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">95%</h3>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl">
                <Handshake className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">1000+</h3>
              <p className="text-gray-600">Active Volunteers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;