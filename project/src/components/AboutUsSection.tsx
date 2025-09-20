import React, { useState } from 'react';
import { ArrowRight, Users, Award, Target, Flag, Star, Heart } from 'lucide-react';

const AboutUsSection: React.FC = () => {
  const [showStories, setShowStories] = useState(false);
  const [activeTab, setActiveTab] = useState('partners');

  const successStories = [
    {
      name: "Brandon",
      title: "Alumni Spotlight",
      description: "Each quarter, we highlight a different member of our alumni community. When you're a Hire Heroes India alumnus, we celebrate your victories and help you find long-term success in your..."
    },
    {
      name: "Louis",
      title: "Military Appreciation Month",
      description: "Hire Heroes India is delighted to announce that Boeing has increased its commitment to empowering veterans and military spouses in 2022."
    },
    {
      name: "Martin",
      title: "Alumni Spotlight",
      description: "Each quarter, we highlight a different member of our alumni community. We want to celebrate your victories and help you find long-term success in your civilian career..."
    },
    {
      name: "Shane",
      title: "Alumni Spotlight",
      description: "Each quarter, we highlight a different member of our alumni community. We served together and we'll find success together in civilian careers..."
    },
    {
      name: "John",
      title: "Heroes Among Us",
      description: "When you meet Indian Army Veteran John Angeles, a few things are very clear. He loves his family, he loves his country and he is proud..."
    },
    {
      name: "Patrick",
      title: "Heroes Among Us",
      description: "Patrick Cunningham refuses to call himself a hero. For him, it's a title reserved for the other service members who served alongside him for 20 years..."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Indian Flag Animation */}
      <div className="relative bg-gradient-to-r from-orange-600 via-white to-green-600 py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-orange-500 to-orange-400 animate-pulse"></div>
          <div className="absolute top-1/3 left-0 w-full h-1/3 bg-white"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-green-500 to-green-400 animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center animate-spin-slow">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                <span className="text-4xl">🇮🇳</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-6">
            ABOUT HIRE HEROES
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-orange-600 mb-8">
            INDIA
          </h2>
          <p className="text-2xl md:text-3xl text-gray-900 font-semibold mb-4">
            Our mission is your next one
          </p>
          <p className="text-xl text-gray-800 max-w-4xl mx-auto">
            We help Indian military members, veterans and military spouses find new careers.
          </p>
        </div>
      </div>

      {/* Mission Statement with Tank Animation */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-64 h-32 bg-gradient-to-r from-green-600 to-green-800 rounded-lg mx-auto flex items-center justify-center animate-bounce">
                  <span className="text-6xl">🚗</span>
                </div>
                <div className="absolute -top-4 -right-4">
                  <div className="w-16 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
            <div className="text-white">
              <h3 className="text-4xl font-bold mb-6">Our Mission</h3>
              <p className="text-xl leading-relaxed">
                Hire Heroes India empowers Indian military members, veterans, and military spouses 
                to succeed in the civilian workforce.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Origin Story */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                It Started with One
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Indian Army Sergeant Justin Callahan was severely injured in a landmine explosion 
                while on patrol in Afghanistan. Back home as a patient at Walter Reed Army Medical Center, 
                he met John Bardis. The two formed an immediate bond, and Bardis learned that Callahan's 
                biggest concern, despite his injuries, was finding employment.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                After offering Callahan a job on the spot, he was inspired to create Hire Heroes India—a 
                nonprofit that provides free job search assistance to Indian military members, veterans, 
                and their spouses.
              </p>
              <button 
                onClick={() => setShowStories(true)}
                className="bg-gradient-to-r from-orange-500 to-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-orange-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                VIEW MORE STORIES
              </button>
            </div>
            <div className="text-center">
              <div className="w-64 h-64 bg-gradient-to-r from-orange-500 to-green-600 rounded-full mx-auto flex items-center justify-center mb-4">
                <span className="text-8xl">🎖️</span>
              </div>
              <p className="text-lg text-gray-600">Indian Army at the Border</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories Modal */}
      {showStories && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-bold text-gray-900">Success Stories</h2>
                <button 
                  onClick={() => setShowStories(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {successStories.map((story, index) => (
                  <div key={index} className="bg-gradient-to-br from-orange-50 to-green-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-green-600 rounded-full flex items-center justify-center mr-4">
                        <Star className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{story.name}</h3>
                        <p className="text-orange-600 font-semibold">{story.title}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">{story.description}</p>
                    <button className="text-orange-600 font-semibold hover:text-orange-700">
                      Read more →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Handshake Image */}
      <div className="bg-gradient-to-r from-orange-100 to-green-100 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="w-32 h-32 bg-gradient-to-r from-orange-500 to-green-600 rounded-full mx-auto flex items-center justify-center mb-8">
            <span className="text-6xl">🤝</span>
          </div>
        </div>
      </div>

      {/* Driving Our Mission */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="bg-gradient-to-r from-orange-500 to-green-600 rounded-xl p-8 mb-8 animate-pulse">
              <h2 className="text-4xl font-bold text-white mb-4">Driving our Mission</h2>
              <p className="text-xl text-white">
                This nation's military community deserves our best. From our leadership, board of directors, 
                partners, and donors – they are how we ensure we make our mission happen, so you can find the next one.
              </p>
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setActiveTab('partners')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'partners' 
                    ? 'bg-orange-500 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                }`}
              >
                Partners
              </button>
              <button
                onClick={() => setActiveTab('leadership')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'leadership' 
                    ? 'bg-orange-500 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                }`}
              >
                Leadership
              </button>
              <button
                onClick={() => setActiveTab('board')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === 'board' 
                    ? 'bg-orange-500 text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                }`}
              >
                Board of Directors
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'partners' && (
            <div>
              <div className="text-center mb-12">
                <div className="w-32 h-32 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto flex items-center justify-center mb-6">
                  <Target className="h-16 w-16 text-white" />
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-6">OUR PARTNERS</h3>
                <p className="text-xl text-gray-700 max-w-4xl mx-auto mb-8">
                  Working hand-in-hand with us to help veterans. Hire Heroes India is proud to work 
                  with each and every one of our partners – all of whom are dedicated to making a 
                  difference in the lives our nation's military members and their spouses.
                </p>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-8 mb-12">
                <p className="text-lg text-gray-700 leading-relaxed">
                  These organizations have made a real difference for those heroes who are ready to find 
                  a new career path and tread a successful path in the civilian workforce. Whether they are 
                  empowering veterans and military spouses with job opportunities or contributing to help 
                  Hire Heroes India continue our mission, we are grateful for our partners' commitment.
                </p>
              </div>

              {/* Employment Sectors */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Flag className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Government Sector</h4>
                  <p className="text-gray-700 text-sm">
                    Ex-servicemen get reservations in central and state government jobs: 
                    Ministry of Defence, Railways, Banking Sector, Central Armed Police Forces.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Private Sector</h4>
                  <p className="text-gray-700 text-sm">
                    Tata Group, Reliance Industries, Adani Group, Mahindra Group, 
                    Infosys & Wipro, Amazon, Airlines & Airports.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Special Platforms</h4>
                  <p className="text-gray-700 text-sm">
                    Directorate General Resettlement (DGR), Army Welfare Placement Organisation (AWPO), 
                    Corporate tie-ups with IT firms.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
                  <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">Support Services</h4>
                  <p className="text-gray-700 text-sm">
                    Training programs, placement assistance, career counseling, 
                    and ongoing support for military families.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'leadership' && (
            <div className="text-center">
              <h3 className="text-4xl font-bold text-gray-900 mb-6">Our Leadership Team</h3>
              <p className="text-xl text-gray-700 max-w-4xl mx-auto">
                Our experienced leadership team brings decades of military and civilian expertise 
                to guide our mission of supporting Indian military veterans and their families.
              </p>
            </div>
          )}

          {activeTab === 'board' && (
            <div className="text-center">
              <h3 className="text-4xl font-bold text-gray-900 mb-6">Board of Directors</h3>
              <p className="text-xl text-gray-700 max-w-4xl mx-auto">
                Our distinguished board of directors provides strategic oversight and governance 
                to ensure we fulfill our mission with excellence and integrity.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AboutUsSection;