import { FaArrowRight, FaFacebook, FaInstagram, FaLinkedin, FaTint, FaTwitter } from 'react-icons/fa';
import { 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiArrowUp,
  FiTwitter,
  FiLinkedin,
  FiGithub
} from 'react-icons/fi';
import { FaUserDoctor } from "react-icons/fa6";
import { 
  RiRobot2Line, 
  RiVipCrownFill 
} from 'react-icons/ri';

const SimplePremiumFooter = () => {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Features', href: '#' },
    { name: 'Pricing', href: '#' },
    { name: 'Documentation', href: '#' },
    { name: 'Support', href: '#' },
    { name: 'Enterprise', href: '#' }
  ];

  const companyLinks = [
    { name: 'About', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Contact', href: '#' }
  ];

  const legalLinks = [
    { name: 'Privacy', href: '#' },
    { name: 'Terms', href: '#' },
    { name: 'Security', href: '#' },
    { name: 'Compliance', href: '#' }
  ];

 

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-purple-900 text-white">
      {/* Main Footer */}
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <RiRobot2Line className="text-white text-lg" />
              </div>
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  AlphaCue AI VAT
                </h3>
                
              </div>
            </div>
            
            <p className="text-purple-200 text-lg max-w-md">
          Transforming animal healthcare with advanced AI technology. Deliver exceptional care through intelligent diagnostics and proactive health insights.
            </p>


 <div className="flex space-x-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="p-2 bg-purple-700 hover:bg-purple-600 rounded-lg transition-all duration-300 transform hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Newsletter */}
            {/* <div className="space-y-3">
              <p className="text-white font-semibold">Stay Updated</p>
              <form onSubmit={handleSubscribe} className="flex space-x-2 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold text-white transition-colors duration-300"
                >
                  Subscribe
                </button>
              </form>
            </div> */}
          </div>

          {/* Links Columns */}
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-lg">Product</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="flex items-center text-gray-300 hover:text-white transition-all duration-200 group"
                  >
                    <FaArrowRight className="w-3 h-3 mr-3 text-purple-400 transform group-hover:translate-x-1 transition-transform" />

                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-semibold text-lg">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="flex items-center text-gray-300 hover:text-white transition-all duration-200 group"
                  >
                      <FaArrowRight className="w-3 h-3 mr-3 text-purple-400 transform group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-semibold text-lg">Contact</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-purple-200 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

s      
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-purple-300 text-sm">
              &copy; 2024 AlphaCue AI VAT. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-sm">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-purple-300 hover:text-white transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Social & Scroll */}
            <div className="flex items-center space-x-4">
              {/* Social Links */}
              {/* <div className="flex items-center space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="text-purple-300 hover:text-white transition-colors duration-300"
                    aria-label={social.name}
                  >
                    <social.icon className="text-lg" />
                  </a>
                ))}
              </div> */}

              {/* Scroll to Top */}
              <button
                onClick={scrollToTop}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-xl text-white transition-colors duration-300 text-sm"
              >
                <span>Top</span>
                <FiArrowUp className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* floating button */}
         <div className="fixed bottom-6 right-6 z-50">
        <button className="group relative">
          <div className="absolute inset-0 bg-purple-600 rounded-full blur-md group-hover:blur-lg transition-all duration-300"></div>
          <div className="relative bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4 rounded-full shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300">
            <FaUserDoctor className="w-6 h-6" />
          </div>
          <div className="absolute -top-2 -right-2">
            <span className="flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-purple-500"></span>
            </span>
          </div>
        </button>
      </div>
    </footer>
  );
};

export default SimplePremiumFooter;