// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  ShareIcon,
  ChatBubbleLeftRightIcon,
  GlobeAltIcon,
  UserGroupIcon
} from '@heroicons/react/24/solid';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { title: 'Home', path: '/' },
    { title: 'About', path: '/about' },
    { title: 'Services', path: '/services' },
    { title: 'Courses', path: '/courses' },
    { title: 'Contact', path: '/contact' },
    { title: 'Contact Us', path: '/contact-us' }
  ];

  const legalLinks = [
    { title: 'Privacy Policy', path: '/privacy-policy' },
    { title: 'Terms of Service', path: '/terms' },
    { title: 'Refund Policy', path: '/refund' }
  ];

  const socialLinks = [
    { 
      icon: ShareIcon, 
      path: 'https://facebook.com/englishvinglish',
      color: 'text-blue-600'
    },
    { 
      icon: ChatBubbleLeftRightIcon, 
      path: 'https://twitter.com/englishvinglish',
      color: 'text-sky-500'
    },
    { 
      icon: GlobeAltIcon, 
      path: 'https://instagram.com/englishvinglish',
      color: 'text-pink-600'
    },
    { 
      icon: UserGroupIcon, 
      path: 'https://linkedin.com/company/englishvinglish',
      color: 'text-blue-700'
    }
  ];

  return (
    <footer className="bg-neutral-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold mb-4 text-white">
            English Vinglish
          </h3>
          <p className="text-neutral-400 mb-4">
            Your comprehensive platform for mastering the English language through innovative, interactive learning.
          </p>
          
          {/* Contact Info */}
          <div className="space-y-2">
            <div className="flex items-center">
              <EnvelopeIcon className="h-5 w-5 mr-2 text-primary-500" />
              <a 
                href="mailto:support@englishvinglish.com" 
                className="hover:text-primary-400"
              >
                support@englishvinglish.com
              </a>
            </div>
            <div className="flex items-center">
              <PhoneIcon className="h-5 w-5 mr-2 text-primary-500" />
              <a 
                href="tel:+919582067674" 
                className="hover:text-primary-400"
              >
                +91 9582067674
              </a>
            </div>
            <div className="flex items-center">
              <MapPinIcon className="h-5 w-5 mr-2 text-primary-500" />
              <span>Greater Noida, Uttar Pradesh, India</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">
            Quick Links
          </h4>
          <ul className="space-y-2">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <Link 
                  to={link.path} 
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">
            Legal
          </h4>
          <ul className="space-y-2">
            {legalLinks.map((link, index) => (
              <li key={index}>
                <Link 
                  to={link.path} 
                  className="text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">
            Stay Updated
          </h4>
          <p className="text-neutral-400 mb-4">
            Subscribe to our newsletter for language learning tips and updates.
          </p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full px-4 py-2 rounded-l-lg bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button 
              type="submit" 
              className="bg-primary-600 text-white px-4 py-2 rounded-r-lg hover:bg-primary-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800 mt-8 pt-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          {/* Copyright */}
          <p className="text-neutral-400 mb-4 md:mb-0">
            {currentYear} English Vinglish. All Rights Reserved.
          </p>

          {/* Social Links */}
          <div className="flex space-x-4">
            {socialLinks.map((social, index) => (
              <a 
                key={index} 
                href={social.path} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`${social.color} hover:opacity-75 transition-opacity`}
              >
                <social.icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;