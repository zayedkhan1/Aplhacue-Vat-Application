import { useState, useEffect, useContext } from 'react';
import { FaChartBar, FaClinicMedical, FaHome, FaUser } from 'react-icons/fa';
import { FiMenu, FiX,  } from 'react-icons/fi';
import { RiRobot2Line,} from 'react-icons/ri';
import { TbLogin } from 'react-icons/tb';
import { TiDocumentAdd } from "react-icons/ti";
import { TbReportAnalytics } from "react-icons/tb";
import { Link } from 'react-router-dom';
import UserProfile from './UserProfile';
import { AuthContext } from '../Authintication/AuthProvider';
import { FaShop } from 'react-icons/fa6';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user} = useContext(AuthContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState('home');

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' ,href:'/',icon:<FaHome></FaHome>},
    { name: 'AI Analysis', id: 'analysis' ,href:'/ai-analysis', icon:<FaChartBar></FaChartBar>},
    { name: 'VAT Reports', id: 'reports',href:'/vat-report',icon: <TbReportAnalytics /> },
    { name: 'Nearby Vat', id: 'nearby-vat',href:'/nearby-vat',icon: <FaClinicMedical></FaClinicMedical> },
    { name: 'Shop', id: 'shop',href:'/shop',icon: <FaShop></FaShop> },
  ];



  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-purple-700 backdrop-blur-lg shadow-lg border-b border-purple-100' 
        : 'bg-gradient-to-r from-purple-900 via-purple-800 to-purple-900'
    }`}>
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl shadow-lg">
              <RiRobot2Line className="text-white text-xl" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-xl tracking-tight">
                AlphaCue
              </span>
              <span className="text-purple-200 text-xs font-medium">
                AI VAT Assistant
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map(({id, name, href, icon}) => (
              <Link
                to={href}
                key={id}
                onClick={() => setActiveItem(id)}
                className={ ` flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeItem === id
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25'
                    : 'text-purple-100 hover:bg-purple-700/50 hover:text-white'
                }`}
              >
                  <span className="w-4 h-4">{icon}</span>
                  <span>{name}</span>
              </Link>
            ))}
          </div>

          {/* Right Section - Search, Notifications, User Menu */}
          <div className="hidden md:flex items-center space-x-4">


            {user
            
            
             ? <UserProfile></UserProfile>
              : <>
              
               {/* login btn */}
            <Link to='/login'
             className={`flex items-center space-x-2 px-4 py-2 rounded-full cursor-pointer shadow-md transition-all duration-200 ${isScrolled
                      ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800'
                      : 'bg-white text-purple-600 hover:bg-purple-50'
                    }`}>
                    <TbLogin className="w-4 h-4" />
                    <span className="text-sm font-medium">Login</span>
                  </Link>

                   {/* register btn */}
                  <Link to='/register'
                     className={`flex items-center space-x-2 px-4 py-2 cursor-pointer rounded-full shadow-md transition-all duration-200 ${isScrolled
                      ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800'
                      : 'bg-white text-purple-600 hover:bg-purple-50'
                    }`}>
                    <FaUser className="w-4 h-4" />
                    <span className="text-sm font-medium">Register</span>
                  </Link>
              
              </>
            
            
            }
           
            
         

            {/* User Menu */}
            <div className="relative">
            

            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
          
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-purple-200 hover:text-white hover:bg-purple-700/50 rounded-lg transition-all duration-200"
            >
              {isOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-t border-purple-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveItem(item.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeItem === item.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                }`}
              >
                {item.name}
              </button>
            ))}
            
            {/* Mobile User Menu */}
            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="flex items-center space-x-3 px-4 py-3 bg-purple-50 rounded-lg">
               
              </div>
              
             
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

