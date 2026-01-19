
import { useState, useEffect } from 'react';
import { FaPaw, FaStethoscope, FaMapMarkerAlt, FaRobot, FaArrowRight, FaPlay, FaHeartbeat, FaShieldAlt, FaCheckCircle, FaStar, FaUserMd, FaClock } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const AlphaCueAIBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  

  const slides = [
    {
      title: "Your Pet's Health",
      subtitle: "AI-Powered Care",
      description: "Revolutionary virtual veterinary assistance at your fingertips with advanced AI diagnostics",
      gradient: "from-purple-500 to-blue-500",
     
    },
    {
      title: "Instant Analysis",
      subtitle: "Smart Diagnosis",
      description: "Upload images and get immediate health insights powered by machine learning algorithms",
      gradient: "from-green-500 to-teal-500",
      
    },
    {
      title: "24/7 Support",
      subtitle: "Always Available",
      description: "Round-the-clock veterinary guidance and emergency support whenever you need it",
      gradient: "from-orange-500 to-red-500",
     
    }
  ];

  const stats = [
    { number: "99.2%", label: "Accuracy", icon: <FaCheckCircle className="w-4 h-4" /> },
    { number: "50K+", label: "Pets Helped", icon: <FaPaw className="w-4 h-4" /> },
    { number: "24/7", label: "Available", icon: <FaClock className="w-4 h-4" /> }
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen mt-10 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden p-10">
      {/* Enhanced Background Elements - Cleaner Version */}
      <div className="absolute inset-0">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
        
        {/* Soft Animated Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 20, 0],
            y: [0, -15, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40"
          animate={{
            scale: [1.1, 1, 1.1],
            x: [0, -25, 0],
            y: [0, 20, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            scale: [1, 1.05, 1],
            x: [0, 15, 0],
            y: [0, 10, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 6
          }}
        />

        {/* Subtle Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-blue-200/30 rounded-full"
              style={{
                width: `${Math.random() * 8 + 4}px`,
                height: `${Math.random() * 8 + 4}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 5
              }}
            />
          ))}
        </div>
      </div>

      {/* Animated Floating Paw Icons */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-blue-200/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          >
            <FaPaw className="text-3xl" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Main Banner Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content - Enhanced */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
               

        
                {/* Title Section */}
                <div className="space-y-6">
                  <motion.h1 
                    className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                  >
                    {slides[currentSlide].title}
                    <br />
                    <span className={`bg-gradient-to-r ${slides[currentSlide].gradient} bg-clip-text text-transparent`}>
                      {slides[currentSlide].subtitle}
                    </span>
                  </motion.h1>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xl md:text-2xl text-gray-600 max-w-2xl leading-relaxed font-light"
                  >
                    {slides[currentSlide].description}
                  </motion.p>
                </div>

                {/* Stats Row */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-wrap gap-6 pt-4"
                >
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8 },
                        visible: { opacity: 1, scale: 1 }
                      }}
                      className="flex items-center space-x-3 bg-white/80 backdrop-blur-md rounded-2xl px-4 py-3 border border-gray-200 shadow-lg"
                    >
                      <div className={`text-${slides[currentSlide].gradient.split(' ')[1]}`}>
                        {stat.icon}
                      </div>
                      <div>
                        <div className="text-gray-900 font-bold text-lg">{stat.number}</div>
                        <div className="text-gray-600 text-sm">{stat.label}</div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex flex-col sm:flex-row gap-4 pt-6"
                >
                  <motion.button
                    whileHover={{ 
                      scale: 1.05, 
                      boxShadow: "0 20px 40px rgba(147, 51, 234, 0.4)" 
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 transition-all duration-300 shadow-2xl"
                  >
                    <FaRobot className="text-lg" />
                    <span className="text-lg">Start Free Analysis</span>
                    <FaArrowRight className="text-sm" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/80 backdrop-blur-md border border-gray-300 text-gray-700 px-8 py-4 rounded-2xl font-semibold flex items-center justify-center space-x-3 hover:bg-white transition-all duration-300 shadow-lg"
                  >
                    <FaPlay className="text-sm" />
                    <span className="text-lg">Watch Demo</span>
                  </motion.button>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Enhanced Slide Indicators */}
            <div className="flex items-center space-x-4 pt-8">
              {slides.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`relative rounded-full transition-all duration-500 ${
                    currentSlide === index 
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  animate={{
                    width: currentSlide === index ? 32 : 12,
                    height: 12
                  }}
                >
                  {currentSlide === index && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                      layoutId="activeIndicator"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Premium AI Vet Card */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative"
          >
            {/* Main Card Container */}
            <motion.div
              className="relative group"
              whileHover={{ 
                scale: 1.02,
                y: -5
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Background Glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Main Card */}
              <div className="relative bg-gradient-to-br from-purple-500 via-purple-600 to-blue-500 rounded-3xl p-1 shadow-2xl">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/20">
                  <div className="text-center space-y-6">
                    {/* Animated Icon */}
                    <motion.div
                      className="relative mx-auto"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="absolute inset-0 bg-linear-to-r from-purple-400 to-blue-400 rounded-full blur-md opacity-50 animate-pulse" />
                      <div className="relative w-24 h-24 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center shadow-lg border border-white/50">
                        <motion.div
                          animate={{
                            rotate: [0, 5, 0, -5, 0],
                            scale: [1, 1.05, 1]
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <FaRobot className="w-12 h-12 text-gradient-to-r from-purple-600 to-blue-600" />
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div className="space-y-4">
                      <h3 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent">
                        AI Health Scan
                      </h3>
                      <p className="text-gray-600 font-medium text-lg">
                        Advanced Pet Health Assessment
                      </p>
                    </div>

                    {/* Status */}
                    <motion.div
                      className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-5 border border-blue-100/50 shadow-sm"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-left">
                          <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Status</div>
                          <div className="font-bold text-gray-900 text-lg">AI Ready</div>
                        </div>
                        <motion.div
                          className="flex items-center space-x-1 bg-green-100 px-3 py-1 rounded-full"
                          animate={{
                            boxShadow: ["0 0 0px rgba(34, 197, 94, 0)", "0 0 15px rgba(34, 197, 94, 0.5)", "0 0 0px rgba(34, 197, 94, 0)"]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity
                          }}
                        >
                          <FaCheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-xs font-semibold text-green-700">LIVE</span>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* Action Button */}
                    <Link to='/ai-analysis'>
                      <motion.button
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transform transition-all duration-300 group overflow-hidden relative"
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 20px 40px rgba(147, 51, 234, 0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        <div className="relative flex items-center justify-center space-x-3">
                          <FaStethoscope className="w-5 h-5" />
                          <span className="text-lg">Start AI Analysis</span>
                        </div>
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Enhanced Floating Indicators */}
            <motion.div
              className="absolute -top-6 -right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-2xl border border-white/20"
              animate={{
                y: [0, -8, 0],
                rotate: [0, 2, 0, -2, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{ scale: 1.1 }}
            >
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-4 h-4 bg-green-400 rounded-full animate-ping" />
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    24/7
                  </div>
                  <div className="text-xs font-semibold text-gray-600">Vets Online</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-2xl border border-white/20"
              animate={{
                y: [0, 8, 0],
                rotate: [0, -2, 0, 2, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              whileHover={{ scale: 1.1 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                  4.9
                </div>
                <div className="flex justify-center space-x-0.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 * i }}
                    >
                      <FaStar className="w-3 h-3 text-yellow-400 fill-current" />
                    </motion.div>
                  ))}
                </div>
                <div className="text-xs font-semibold text-gray-600">Expert Rating</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AlphaCueAIBanner;