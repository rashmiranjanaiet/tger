import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft, CheckCircle, User, Mail, Phone, MapPin } from 'lucide-react';

interface RegistrationFlowProps {
  onClose: () => void;
}

const RegistrationFlow: React.FC<RegistrationFlowProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    militaryService: '',
    spouseService: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    goals: '',
    experience: ''
  });

  const steps = [
    'Welcome',
    'Military Service',
    'Spouse Service',
    'Contact Information',
    'Success'
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🇮🇳</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Welcome to the Hire Heroes MyTrak Portal!
            </h2>
            <div className="bg-gradient-to-r from-orange-50 to-green-50 rounded-xl p-6 mb-6">
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Welcome to Hire Heroes India! Your success is our mission, and we're dedicated 
                to supporting you on your path to meaningful employment.
              </p>
              <p className="text-gray-700 mb-4">
                Thank you for your interest in FREE services – we are excited to connect with you. 
                New here? To get you to a staff member, we need you to answer a few questions about 
                your goals and background so we can tailor our services to your unique journey.
              </p>
              <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-800">
                  <strong>Important:</strong> If you previously created a MyTrak profile, please 
                  DO NOT create another. Creating a new profile may cause a conflict in our system 
                  and delay support.
                </p>
              </div>
              <p className="text-sm text-gray-600">
                Be sure to check your email (including spam) for account status information. 
                Email rashmiranjanabc241947@gmail.com for assistance!
              </p>
            </div>
            <button
              onClick={handleNext}
              className="bg-gradient-to-r from-orange-500 to-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-orange-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              LET'S GET STARTED
            </button>
          </div>
        );

      case 1:
        return (
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🎖️</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Have you served in the Indian military at any time?
            </h2>
            <div className="space-y-4 max-w-md mx-auto">
              <button
                onClick={() => {
                  handleInputChange('militaryService', 'yes');
                  handleNext();
                }}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                  formData.militaryService === 'yes'
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-gray-300 hover:border-orange-500 hover:bg-orange-50'
                }`}
              >
                <span className="text-xl font-semibold">YES</span>
              </button>
              <button
                onClick={() => {
                  handleInputChange('militaryService', 'no');
                  handleNext();
                }}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                  formData.militaryService === 'no'
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-gray-300 hover:border-orange-500 hover:bg-orange-50'
                }`}
              >
                <span className="text-xl font-semibold">NO</span>
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">💑</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Has your spouse or partner served in the Indian military at any time?
            </h2>
            <div className="space-y-4 max-w-md mx-auto">
              <button
                onClick={() => {
                  handleInputChange('spouseService', 'yes');
                  handleNext();
                }}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                  formData.spouseService === 'yes'
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-gray-300 hover:border-orange-500 hover:bg-orange-50'
                }`}
              >
                <span className="text-xl font-semibold">YES</span>
              </button>
              <button
                onClick={() => {
                  handleInputChange('spouseService', 'no');
                  handleNext();
                }}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-300 ${
                  formData.spouseService === 'no'
                    ? 'border-green-500 bg-green-50 text-green-800'
                    : 'border-gray-300 hover:border-orange-500 hover:bg-orange-50'
                }`}
              >
                <span className="text-xl font-semibold">NO</span>
              </button>
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">CONTACT INFORMATION</h2>
              <p className="text-gray-600">STEP {currentStep} OF {steps.length - 2}</p>
            </div>

            <div className="space-y-6 max-w-2xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                      placeholder="Enter first name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                      placeholder="Enter last name"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="Enter email address"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="Enter phone number"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="Enter your address"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="Enter city"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="Enter state"
                  />
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={handleNext}
                  disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                  className="bg-gradient-to-r from-orange-500 to-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-orange-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  CONTINUE
                </button>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center">
            <div className="relative mb-8">
              <div className="w-32 h-32 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle className="h-16 w-16 text-white" />
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
                <span className="text-2xl">🎉</span>
              </div>
            </div>
            
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Registration Successful!
            </h2>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 mb-8">
              <p className="text-xl text-gray-800 mb-4">
                Welcome aboard, <span className="font-bold text-green-700">{formData.firstName}!</span>
              </p>
              <p className="text-lg text-gray-700">
                Our team will contact you within 24-48 hours to discuss your career goals 
                and match you with the perfect opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="text-2xl mb-2">📧</div>
                <p className="text-sm text-gray-600">Check your email for confirmation</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="text-2xl mb-2">📞</div>
                <p className="text-sm text-gray-600">We'll call you to schedule consultation</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-md">
                <div className="text-2xl mb-2">🚀</div>
                <p className="text-sm text-gray-600">Start your career transformation</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-12 py-4 rounded-full text-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              CONTINUE TO DASHBOARD
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-green-600 p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Hire Heroes India - Registration</h1>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          {/* Progress Bar */}
          {currentStep > 0 && currentStep < steps.length - 1 && (
            <div className="mt-4">
              <div className="flex items-center justify-between text-white text-sm mb-2">
                <span>Progress</span>
                <span>{currentStep} of {steps.length - 2}</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-white h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / (steps.length - 2)) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-8">
          {renderStep()}
        </div>

        {/* Footer */}
        {currentStep > 0 && currentStep < steps.length - 1 && (
          <div className="border-t border-gray-200 p-6 flex justify-between">
            <button
              onClick={handleBack}
              className="flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </button>
            
            {currentStep < 3 && (
              <button
                onClick={handleNext}
                className="flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-green-600 text-white rounded-lg hover:from-orange-600 hover:to-green-700 transition-all duration-300"
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistrationFlow;