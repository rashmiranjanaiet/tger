import React, { useState } from 'react';
import { ArrowRight, Heart, Users, Briefcase, Award, Shield, Target } from 'lucide-react';

interface GetInvolvedSectionProps {
  onGetStarted: () => void;
}

const GetInvolvedSection: React.FC<GetInvolvedSectionProps> = ({ onGetStarted }) => {
  const [showVolunteerModal, setShowVolunteerModal] = useState(false);
  const [showPartnerModal, setShowPartnerModal] = useState(false);

  const volunteerIndustries = [
    "Federal and State Law Enforcement",
    "Information Technology: Front End Development and Software Development",
    "Emergency Management",
    "Operations and Logistics",
    "Consulting",
    "Healthcare",
    "Video Game Design",
    "Graphic Design",
    "Insurance",
    "Welding",
    "Machinist",
    "Plumbing",
    "Maintenance"
  ];

  const volunteerCompanies = [
    "Utility Companies",
    "Amazon",
    "Disney",
    "Google",
    "Lockheed Martin",
    "Booz Allen Hamilton",
    "Northrop Grumman",
    "General Dynamics",
    "Federal Departments",
    "PriceWaterhouseCoopers"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Mountain Soldier */}
      <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Mountain Animation */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-gray-800 to-gray-600 transform skew-y-1"></div>
          <div className="absolute bottom-0 right-0 w-2/3 h-1/2 bg-gradient-to-t from-gray-700 to-gray-500 transform -skew-y-2"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div className="w-16 h-32 bg-gradient-to-b from-orange-500 to-green-600 rounded-lg animate-pulse"></div>
              <div className="absolute -top-4 -left-8 w-8 h-8 bg-yellow-400 rounded-full animate-bounce"></div>
              <div className="absolute -top-2 -right-8 w-6 h-6 bg-red-500 rounded-full animate-pulse"></div>
              <div className="absolute top-8 -left-12 w-32 h-2 bg-orange-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Support Network Animation */}
        <div className="absolute inset-0 opacity-40">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                top: `${20 + (i * 10)}%`,
                left: `${10 + (i * 10)}%`,
                animationDelay: `${i * 0.5}s`
              }}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-12 animate-fadeIn">
            <h1 className="text-6xl md:text-8xl font-bold mb-8">
              GET INVOLVED
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-yellow-300 mb-8">
              The perfect opportunity for support
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto">
              Do you want to say, "Thank you for your service," more often or in a more tangible manner? 
              This is your perfect opportunity. You too can make a difference in the lives of deserving 
              military service members and for their entire family today – either through time or financial support.
            </p>
          </div>
        </div>
      </div>

      {/* Support Methods */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Three Valued Methods of Support
            </h2>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto">
              Hire Heroes India is always happy to accept your support of Indian armed forces 
              servicemen and women – and we offer three valued methods of doing so:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Volunteer Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <span className="text-2xl">🦸‍♂️</span>
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full animate-bounce"></div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">VOLUNTEER</h3>
              <p className="text-gray-700 mb-8 leading-relaxed">
                Hire Heroes India is grateful to anyone willing to offer their time and experience 
                to help this nation's veterans and their spouses to successfully transition to the 
                civilian workforce. Every day we rely on a committed and impressive corps of volunteers 
                across the nation - and there is always room for more.
              </p>
              <button
                onClick={() => setShowVolunteerModal(true)}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg animate-pulse"
              >
                VOLUNTEER NOW
              </button>
            </div>

            {/* Partner Card */}
            <div className="bg-gradient-to-br from-orange-50 to-red-100 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <Briefcase className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">PARTNER</h3>
              <p className="text-gray-700 mb-8 leading-relaxed">
                There are a number of ways your company can connect with Hire Heroes India to make 
                a difference from hiring veterans to supporting their transition.
              </p>
              <button
                onClick={() => setShowPartnerModal(true)}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 rounded-full font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                BECOME A PARTNER
              </button>
            </div>

            {/* Donate Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <Heart className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">DONATE</h3>
              <p className="text-gray-700 mb-8 leading-relaxed">
                Your financial support helps us provide free services to more military members, 
                veterans, and their spouses across India.
              </p>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-full font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                DONATE NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Volunteer Modal */}
      {showVolunteerModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            {/* Background with soldier image */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-20">
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center">
                  <span className="text-6xl">🎖️</span>
                </div>
              </div>
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-4xl font-bold">Volunteer Opportunities</h2>
                  <button 
                    onClick={() => setShowVolunteerModal(false)}
                    className="text-white hover:text-gray-300 text-2xl"
                  >
                    ×
                  </button>
                </div>
                <p className="text-xl">Help our heroes transition to civilian careers</p>
              </div>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Industries We Need</h3>
                  <div className="space-y-2">
                    {volunteerIndustries.map((industry, index) => (
                      <div key={index} className="flex items-center p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                        <Target className="h-4 w-4 text-blue-600 mr-3" />
                        <span className="text-gray-700">{industry}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Partner Companies</h3>
                  <div className="space-y-2">
                    {volunteerCompanies.map((company, index) => (
                      <div key={index} className="flex items-center p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
                        <Award className="h-4 w-4 text-orange-600 mr-3" />
                        <span className="text-gray-700">{company}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-xl">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Mentoring</h4>
                  <p className="text-gray-700 text-sm">
                    Help a veteran or military spouse address specific needs related to their job search.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Fundraising</h4>
                  <p className="text-gray-700 text-sm">
                    Plan and conduct independent events with proceeds benefiting Hire Heroes India.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Federal Sector</h4>
                  <p className="text-gray-700 text-sm">
                    Speak with veterans interested in working for the federal government.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-yellow-50 to-orange-100 p-6 rounded-xl">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Webinars</h4>
                  <p className="text-gray-700 text-sm">
                    Share your industry knowledge through our webinar events.
                  </p>
                </div>
              </div>

              <div className="text-center mt-8">
                <button
                  onClick={() => {
                    setShowVolunteerModal(false);
                    onGetStarted();
                  }}
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-12 py-4 rounded-full text-xl font-bold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  START VOLUNTEERING TODAY
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Partner Modal */}
      {showPartnerModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-orange-600 to-red-700 p-8 text-white">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-4xl font-bold">Partner With Us</h2>
                <button 
                  onClick={() => setShowPartnerModal(false)}
                  className="text-white hover:text-gray-300 text-2xl"
                >
                  ×
                </button>
              </div>
              <p className="text-xl">The heroes you need are here</p>
            </div>
            
            <div className="p-8">
              <div className="text-center mb-12">
                <h3 className="text-4xl font-bold text-gray-900 mb-6">Help Military Families Build Bright Futures</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="bg-gradient-to-br from-orange-50 to-red-100 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Hire Veterans</h4>
                  <p className="text-gray-700 mb-4">
                    Engage and hire veterans and military spouses through our recruitment resources.
                  </p>
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl">👨‍💼</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Support Our Mission</h4>
                  <p className="text-gray-700 mb-4">
                    Join us in making an impact by championing our mission.
                  </p>
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl">🎖️</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Direct Placement</h4>
                  <p className="text-gray-700 mb-4">
                    Offering personalized recruitment services tailored to your company.
                  </p>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={() => {
                    setShowPartnerModal(false);
                    onGetStarted();
                  }}
                  className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-12 py-4 rounded-full text-xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  BECOME A PARTNER TODAY
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GetInvolvedSection;