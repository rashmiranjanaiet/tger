import React from 'react';
import { ArrowRight, Target, FileText, Users, Trophy, CheckCircle } from 'lucide-react';

interface JobSeekersSectionProps {
  onGetStarted: () => void;
}

const JobSeekersSection: React.FC<JobSeekersSectionProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Military Graphics */}
      <div className="relative bg-gradient-to-r from-orange-600 via-red-500 to-green-600 min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Military Graphics */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 animate-pulse">
            <div className="w-32 h-32 bg-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-6xl">🎖️</span>
            </div>
          </div>
          <div className="absolute bottom-20 right-20 animate-bounce">
            <div className="w-24 h-24 bg-green-400 rounded-full flex items-center justify-center">
              <span className="text-4xl">⚔️</span>
            </div>
          </div>
          <div className="absolute top-1/2 right-10 animate-ping">
            <div className="w-16 h-16 bg-orange-400 rounded-full flex items-center justify-center">
              <span className="text-2xl">🛡️</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <div className="mb-12 animate-fadeIn">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-slideInFromLeft">
              YOUR NEW MISSION
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-slideInFromRight">
              LIES AHEAD
            </h2>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 mb-8 animate-fadeInUp">
            <p className="text-xl md:text-2xl mb-6 leading-relaxed">
              Whether you are looking for work that's <span className="text-yellow-300 font-bold">full-time</span>, 
              <span className="text-yellow-300 font-bold"> part-time</span>, or <span className="text-yellow-300 font-bold">remote</span>, 
              we will help you meet your goals.
            </p>
            <p className="text-lg md:text-xl opacity-90">
              Our services are personalized to you, and are available to Indian military members, 
              veterans, and military spouses for <span className="text-yellow-300 font-bold text-2xl">FREE</span>.
            </p>
          </div>

          <button
            onClick={onGetStarted}
            className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-12 py-6 rounded-full text-2xl font-bold shadow-2xl transform hover:scale-110 transition-all duration-300 flex items-center mx-auto animate-bounceIn"
          >
            <Target className="mr-3 h-8 w-8" />
            GET STARTED
            <ArrowRight className="ml-3 h-8 w-8 group-hover:translate-x-3 transition-transform" />
          </button>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - How It Works */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Here's How It Works
              </h2>
              <h3 className="text-2xl font-semibold text-orange-600 mb-8">
                Your Path to Job Search Success
              </h3>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Our process is simple: provide personalized career coaching, expert mentoring 
                and job sourcing, then watch veterans and military spouses find great jobs.
              </p>
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-orange-500 to-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-orange-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                GET STARTED NOW
              </button>
            </div>

            {/* Right Side - Process Steps */}
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="bg-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">1</div>
                  <h4 className="ml-4 text-xl font-semibold text-gray-900">Register Online</h4>
                </div>
                <p className="text-gray-700">Register online and choose the program that's right for you.</p>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="bg-green-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">2</div>
                  <h4 className="ml-4 text-xl font-semibold text-gray-900">Resume Building</h4>
                </div>
                <p className="text-gray-700">Get help translating your experience into a professional resume.</p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">3</div>
                  <h4 className="ml-4 text-xl font-semibold text-gray-900">Job Search Training</h4>
                </div>
                <p className="text-gray-700">Learn job search best practices with assistance from our staff and volunteers.</p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">4</div>
                  <h4 className="ml-4 text-xl font-semibold text-gray-900">Mentoring & Interviews</h4>
                </div>
                <p className="text-gray-700">Get connected with career mentors and mock interviewers who can help you put your best foot forward.</p>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="bg-yellow-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">5</div>
                  <h4 className="ml-4 text-xl font-semibold text-gray-900">Get Hired & Alumni</h4>
                </div>
                <p className="text-gray-700">Get hired, join alumni program and keep in touch. We are here for you anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Services Section */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">OUR SERVICES</h2>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto">
              When you register with Hire Heroes India, you get access to our services for free. 
              These services include career coaching, resume writing, mock interviews, and mentoring.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-1">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Resume Writing</h3>
              <p className="text-gray-600 text-center">Professional resume crafting to highlight your military experience.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-1">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Career Coaching</h3>
              <p className="text-gray-600 text-center">One-on-one guidance from experienced career professionals.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-1">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Mock Interviews</h3>
              <p className="text-gray-600 text-center">Practice interviews to build confidence and improve performance.</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-1">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Mentoring</h3>
              <p className="text-gray-600 text-center">Connect with industry professionals for ongoing support.</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-orange-500 to-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-orange-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              LEARN MORE
            </button>
          </div>
        </div>
      </div>

      {/* Programs Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="mb-8">
              <div className="w-full h-64 bg-gradient-to-r from-orange-500 to-green-600 rounded-xl flex items-center justify-center mb-8">
                <div className="text-white text-center">
                  <div className="text-8xl mb-4">🇮🇳</div>
                  <h2 className="text-4xl font-bold">Our Programs</h2>
                </div>
              </div>
            </div>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto">
              Our programs at Hire Heroes India are personalized to empower your career journey. 
              From crafting federal resumes that tell your unique story, honing your interview skills 
              through mock interview sessions with one of our dedicated volunteers, or providing 
              dedicated one-on-one career coaching from one military spouse to another, we're 
              committed to supporting you exactly where you stand.
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-orange-500 to-green-600 text-white px-12 py-6 rounded-full text-2xl font-bold hover:from-orange-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-xl animate-pulse"
            >
              REGISTER TODAY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobSeekersSection;