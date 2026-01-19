// components/UserProfileDropdown.js
import { useState, useRef, useEffect, useContext } from 'react';
import { FaUser, FaSignOutAlt, FaCalendarAlt, FaChevronDown, FaUserCircle } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Authintication/AuthProvider';

const UserProfile = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {user,userSingOut}=useContext(AuthContext)
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
  
    setIsOpen(false);
   
    userSingOut()
    .then(()=>{
      alert('LogOut Successful');
      navigate('/login');
    })
    .catch(error=>{
      console.log(error);
    })
    
  };

  const handleProfileClick = () => {
    setIsOpen(false);
    navigate('/profile');
  };

  const handleAppointmentsClick = () => {
    setIsOpen(false);
    navigate('/appoinment');
  };

  // If no user is logged in, show login/register buttons
  if (!user) 
    {
    // return (
    //   <div className="flex items-center space-x-4">
    //     <Link
    //       to="/login"
    //       className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200"
    //     >
    //       Login
    //     </Link>
    //     <Link
    //       to="/register"
    //       className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
    //     >
    //       Register
    //     </Link>
    //   </div>
    // );
  }

  // Get user initials for avatar   
  const getUserInitials = () => {
    if (user.fullName) {
      return user.fullName
        .split(' ')
        .map(name => name[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return user.email[0].toUpperCase();
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 bg-white/80 backdrop-blur-md rounded-2xl px-4 py-2 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-200 hover:scale-105"
      >
        {/* User Avatar */}
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
          {getUserInitials()}
        </div>
        
        {/* User Info - Hidden on mobile */}
        <div className="hidden md:block text-left">
          <p className="text-sm font-semibold text-gray-900">
            {user.fullName || 'User'}
          </p>
          
        </div>
        
        <FaChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 py-2 z-50 animate-in fade-in-0 zoom-in-95">
          {/* User Info in Dropdown */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                {getUserInitials()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">
                  {user.fullName || 'User'}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button
              onClick={handleProfileClick}
              className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors duration-200 group"
            >
              <FaUserCircle className="w-4 h-4 text-gray-400 group-hover:text-purple-500" />
              <span className="font-medium">Profile</span>
            </button>

            <button
              onClick={handleAppointmentsClick}
              className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors duration-200 group"
            >
              <FaCalendarAlt className="w-4 h-4 text-gray-400 group-hover:text-purple-500" />
              <span className="font-medium">Appointments</span>
            </button>

            <div className="border-t border-gray-100 my-1"></div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 text-left text-red-600 hover:bg-red-50 transition-colors duration-200 group"
            >
              <FaSignOutAlt className="w-4 h-4" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;