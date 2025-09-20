import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Flag } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': [
      'Job Seekers',
      'Companies',
      'About Us',
      'Get Involved'
    ],
    'Support': [
      'Stay Connected',
      'Contact Us',
      'Volunteer',
      'Careers'
    ],
    'Resources': [
      'Store',
      'Privacy Policy',
      'Terms of Condition'
    ]
  };

  const socialLinks = [
    { icon: Instagram, href: '#', color: 'hover:text-pink-500', name: 'Instagram' },
    { icon: Facebook, href: '#', color: 'hover:text-blue-600', name: 'Facebook' },
    { icon: Twitter, href: '#', color: 'hover:text-blue-400', name: 'Twitter' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-700', name: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="relative mr-3">
                <Flag className="h-8 w-8 text-orange-500 animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-white to-green-500 opacity-30 rounded"></div>
              </div>
              <div>
                <h3 className="text-xl font-bold">HIRE HEROES</h3>
                <p className="text-sm text-orange-400 font-semibold">INDIA</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering Indian military members, veterans, and their spouses 
              to succeed in the civilian workforce.
            </p>
            
            {/* Indian Army Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 via-white to-green-500 rounded-full flex items-center justify-center">
                <span className="text-xl">🇮🇳</span>
              </div>
              <div className="text-sm text-gray-400">
                <p className="font-semibold">Jai Hind!</p>
                <p>Serving Those Who Served</p>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-lg font-semibold mb-6 text-orange-400">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-orange-400 transition-colors duration-300 hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Information */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-green-400">Contact Information</h4>
              <div className="space-y-2 text-gray-300">
                <p>📧 info@hireherosindia.org</p>
                <p>📞 +91-11-2345-6789</p>
                <p>📍 New Delhi, India</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-green-400">Emergency Support</h4>
              <div className="space-y-2 text-gray-300">
                <p>📧 rashmiranjanabc241947@gmail.com</p>
                <p>🔥 24/7 Veteran Crisis Line: 1800-XXX-XXXX</p>
                <p>⚡ Rapid Response Team Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media and Copyright */}
      <div className="border-t border-gray-700 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Social Media Links */}
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <span className="text-gray-400 text-sm">Follow Our Mission:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className={`text-gray-400 ${social.color} transition-all duration-300 transform hover:scale-125`}
                  aria-label={social.name}
                >
                  <social.icon className="h-6 w-6 animate-pulse" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © {currentYear} Hire Heroes India. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                🇮🇳 Proudly Supporting Indian Military Heroes 🇮🇳
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Bottom Border */}
      <div className="h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 animate-pulse"></div>
    </footer>
  );
};

export default Footer;