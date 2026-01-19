import { motion } from 'framer-motion';
import { 
  FaRobot, 
  FaStethoscope, 
  FaClinicMedical, 
  FaMobileAlt, 
  FaShieldAlt, 
  FaChartLine,
  FaUpload,
  FaComments,
  FaMapMarkerAlt,
  FaClock,
  FaUserMd,
  FaHeart
} from 'react-icons/fa';

const FeaturesSection = () => {
  const features = [
    {
      icon: <FaRobot className="text-4xl" />,
      title: "AI-Powered Diagnosis",
      description: "Advanced artificial intelligence analyzes pet symptoms and images to provide accurate health assessments and recommendations.",
      gradient: "from-purple-500 to-pink-500",
      features: ["Image Analysis", "Symptom Interpretation", "Health Scoring"]
    },
    {
      icon: <FaStethoscope className="text-4xl" />,
      title: "Virtual Health Assistant",
      description: "24/7 virtual veterinary support with intelligent symptom checking and emergency triage capabilities.",
      gradient: "from-blue-500 to-cyan-500",
      features: ["24/7 Availability", "Emergency Triage", "Health Monitoring"]
    },
    {
      icon: <FaClinicMedical className="text-4xl" />,
      title: "Clinic Locator",
      description: "Intelligent location-based recommendations for nearby veterinary clinics with real-time availability and ratings.",
      gradient: "from-green-500 to-emerald-500",
      features: ["GPS Location", "Real-time Availability", "User Reviews"]
    },
    {
      icon: <FaUpload className="text-4xl" />,
      title: "Image Analysis",
      description: "Upload photos of your pet's condition for instant AI analysis and preliminary diagnosis.",
      gradient: "from-orange-500 to-red-500",
      features: ["Photo Upload", "Visual Analysis", "Condition Detection"]
    },
    {
      icon: <FaComments className="text-4xl" />,
      title: "Symptom Chat",
      description: "Interactive chat interface to describe your pet's symptoms and receive immediate AI-powered guidance.",
      gradient: "from-indigo-500 to-purple-500",
      features: ["Natural Language", "Interactive Chat", "Instant Responses"]
    },
    {
      icon: <FaShieldAlt className="text-4xl" />,
      title: "Health Records",
      description: "Secure digital health records for your pets with vaccination tracking and medical history.",
      gradient: "from-teal-500 to-blue-500",
      features: ["Secure Storage", "Medical History", "Vaccination Tracking"]
    }
  ];

//   const stats = [
//     { number: "99.2%", label: "Accuracy Rate", icon: <FaChartLine className="text-2xl" /> },
//     { number: "24/7", label: "Available", icon: <FaClock className="text-2xl" /> },
//     { number: "50K+", label: "Pets Helped", icon: <FaHeart className="text-2xl" /> },
//     { number: "500+", label: "Vet Partners", icon: <FaUserMd className="text-2xl" /> }
//   ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Powerful Features for{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Pet Health
            </span>
          </motion.h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Experience the future of pet healthcare with our AI-powered veterinary assistant. 
            Get instant insights, professional guidance, and peace of mind for your furry friends.
          </p>
        </motion.div>

        {/* Stats Section */}
        {/* <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
            
         
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="text-center group"
            >
              <motion.div
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 group-hover:shadow-xl transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  y: -5
                }}
              >
                <motion.div
                  className="text-blue-600 mb-4 flex justify-center"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div> */}

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group"
            >
              <motion.div
                className="h-full bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                  y: -8
                }}
              >
                {/* Gradient Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Icon Container */}
                <motion.div
                  className={`w-20 h-20 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg`}
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 5
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {feature.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Feature List */}
                <div className="space-y-2">
                  {feature.features.map((item, idx) => (
                    <motion.div
                      key={item}
                      className="flex items-center space-x-3 text-gray-700"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + idx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className={`w-2 h-2 bg-gradient-to-r ${feature.gradient} rounded-full`} />
                      <span className="text-sm font-medium">{item}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Hover Border Effect */}
                <div className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${feature.gradient} group-hover:w-full transition-all duration-500`} />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              {[...Array(20)].map((_, i) => (
                <FaHeart 
                  key={i}
                  className="absolute text-white"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    fontSize: `${Math.random() * 20 + 10}px`,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10">
              <h3 className="text-4xl font-bold text-white mb-4">
                Ready to Protect Your Pet's Health?
              </h3>
              <p className="text-purple-100 text-xl mb-8 max-w-2xl mx-auto">
                Join thousands of pet owners who trust AlphaCue AI Vet for their pet's healthcare needs.
              </p>
              
              <motion.button
                className="bg-white text-purple-600 px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(255,255,255,0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Analysis Today
              </motion.button>
              
              <p className="text-purple-200 text-sm mt-4">
                No credit card required • 30-day free trial
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;