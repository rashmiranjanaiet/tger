import React from 'react';
import { ArrowRight, Target, Users, TrendingUp, Award, Shield, Briefcase } from 'lucide-react';

interface CompaniesSectionProps {
  onGetStarted: () => void;
}

const CompaniesSection: React.FC<CompaniesSectionProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-600 via-orange-500 to-green-600 py-20 overflow-hidden">
        {/* Animated Missile Graphics */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 animate-pulse">
            <div className="w-32 h-8 bg-gray-800 rounded-full transform rotate-45"></div>
          </div>
          <div className="absolute bottom-20 right-20 animate-bounce">
            <div className="w-24 h-6 bg-yellow-400 rounded-full transform -rotate-45"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-12 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              THE HEROES YOU NEED
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-yellow-300 mb-8">
              ARE HERE
            </h2>
            <p className="text-xl md:text-2xl text-white opacity-90 max-w-4xl mx-auto">
              Whether you want to hire veterans or support their transition, there are a number of ways 
              your company can get connected with our mission and make a difference.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-orange-500 to-green-600 rounded-xl p-8">
            <div className="flex items-center justify-center mb-6">
              <div className="text-6xl">🇮🇳</div>
            </div>
            <h3 className="text-3xl font-bold text-white text-center mb-4">Our Mission</h3>
            <p className="text-xl text-white text-center">
              Hire Heroes India empowers Indian military members, veterans and their spouses 
              to succeed in the civilian workforce.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8 mb-12">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">The Need</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-6xl mb-4">270K</div>
                <p className="text-lg text-gray-700">
                  Each year over 270K service men and women leave the military; 80% of those individuals 
                  will not have a civilian job lined up following their transition out of the military
                </p>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">811</div>
                <p className="text-lg text-gray-700">
                  Every week, Hire Heroes India has an average of 811 Indian military members, veterans, 
                  and military spouses register for our services
                </p>
              </div>
            </div>
          </div>

          {/* Pilot Image Placeholder */}
          <div className="text-center mb-16">
            <div className="w-64 h-64 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto flex items-center justify-center mb-4">
              <div className="text-8xl">✈️</div>
            </div>
            <p className="text-lg text-gray-600">Indian Air Force Pilot</p>
          </div>
        </div>
      </div>

      {/* The Hire Heroes Difference */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl font-bold text-white text-center mb-16">
            The Hire Heroes India Difference
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 hover:bg-white/20 transition-all duration-300">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white text-center mb-4">Data Driven Approach</h3>
              <p className="text-gray-300 text-center">
                Hire Heroes India is able to meaningfully move the needle on veteran and military spouse 
                employment by leveraging data-driven metrics that result in tangible impact.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 hover:bg-white/20 transition-all duration-300">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white text-center mb-4">Individualized Services</h3>
              <p className="text-gray-300 text-center">
                Hire Heroes India addresses "Employment Skills," the #1 request from transitioning veterans, 
                through a customized 1:1 approach with expert transition specialists.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 hover:bg-white/20 transition-all duration-300">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white text-center mb-4">Unique Programs</h3>
              <p className="text-gray-300 text-center">
                Hire Heroes India understands that the military identity is intersectional, and we created 
                programs unique to their backgrounds and challenges.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Help Military Families */}
      <div className="bg-gradient-to-r from-orange-500 to-green-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-8">
            HELP MILITARY FAMILIES
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-yellow-300">
            BUILD BRIGHT FUTURES
          </h3>
        </div>
      </div>

      {/* Services Grid */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Hire Veterans</h3>
              <p className="text-gray-700 mb-6">
                Engage and hire veterans and military spouses through our recruitment resources 
                such as our job board, virtual career fairs, etc.
              </p>
              <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors">
                Learn More
              </button>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Support Our Mission</h3>
              <p className="text-gray-700 mb-6">
                Join us in making an impact by championing our mission through corporate 
                fundraising and corporate social responsibility initiatives.
              </p>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎖️</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Briefcase className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Direct Placement</h3>
              <p className="text-gray-700 mb-6">
                Offering personalized recruitment services tailored to your company's requirements, 
                providing pre-screened candidates.
              </p>
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💼</span>
              </div>
              <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Partner Testimonials */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Partner Testimonials</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">⚔️</span>
                </div>
              </div>
              <p className="text-gray-300 text-center mb-6 italic">
                "Hire Heroes India has done a tremendous job learning our company and understanding 
                our hiring needs. We have been able to showcase Wells Fargo as a military ready employer."
              </p>
              <p className="text-orange-400 font-bold text-center">- Wells Fargo</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8">
              <p className="text-gray-300 text-center mb-6 italic">
                "Thank you for the opportunity to spotlight our division, it's been less than 24 hours 
                and I am already working with over 12 individuals from the event"
              </p>
              <p className="text-green-400 font-bold text-center">- Beatriz McCarragher, Amazon OpsTechIT</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-8">
              <p className="text-gray-300 text-center mb-6 italic">
                "Thank you, for the opportunity to meet and interview this highly trained pool of candidates"
              </p>
              <p className="text-blue-400 font-bold text-center">- Anonymous Employer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Virtual Career Fair Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-green-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-8 animate-pulse">
            <h2 className="text-4xl font-bold text-white mb-4">HIRE HEROES INDIA</h2>
            <h3 className="text-2xl font-bold text-yellow-300 mb-6">LIVE - VIRTUAL CAREER FAIR</h3>
            <p className="text-xl text-white mb-8">TOMORROW</p>
            <button 
              onClick={onGetStarted}
              className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-colors shadow-xl"
            >
              JOIN NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompaniesSection;