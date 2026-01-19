// import { useContext, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { FaRobot, FaEye, FaEyeSlash, FaUser, FaLock, FaPaw, FaGoogle, FaGithub, FaEnvelope, FaCheck, FaArrowRight, FaShieldAlt, FaHeartbeat, FaStethoscope } from 'react-icons/fa';
// import { Link, Navigate } from 'react-router-dom';
// import { AuthContext } from '../Authintication/AuthProvider';

// const PremiumRegisterForm = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// const {createAccount}=useContext(AuthContext)
//   const [isLoading, setIsLoading] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     watch
//   } = useForm();

//   const password = watch('password');

//   const onSubmit = async (data) => {
//     setIsLoading(true);
//     console.log('Registration data:', data);

//     createAccount(data.email, data.password)
//       .then(result => {
//         const user = result.user;
//         console.log(user);
//         alert('Account Created Successfully');
//         Navigate('/login');
//       })
//       .catch(error => {
//         console.log(error.message);
//       })
//     // Simulate API call
//     await new Promise(resolve => setTimeout(resolve, 2000));
//     setIsLoading(false);
//   };

//   const passwordStrength = (password) => {
//     if (!password) return { strength: 0, color: 'bg-gray-200', text: '' };
    
//     let strength = 0;
//     if (password.length >= 8) strength += 1;
//     if (/[A-Z]/.test(password)) strength += 1;
//     if (/[a-z]/.test(password)) strength += 1;
//     if (/[0-9]/.test(password)) strength += 1;
//     if (/[^A-Za-z0-9]/.test(password)) strength += 1;

//     const strengthMap = {
//       1: { strength: 20, color: 'bg-red-500', text: 'Very Weak' },
//       2: { strength: 40, color: 'bg-orange-500', text: 'Weak' },
//       3: { strength: 60, color: 'bg-yellow-500', text: 'Fair' },
//       4: { strength: 80, color: 'bg-blue-500', text: 'Good' },
//       5: { strength: 100, color: 'bg-green-500', text: 'Strong' }
//     };

//     return strengthMap[strength] || { strength: 0, color: 'bg-gray-200', text: '' };
//   };

//   const strengthInfo = passwordStrength(password);

//   return (
//     <div className="mt-15 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
//       {/* Enhanced Background Elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         {/* Animated Gradient Orbs */}
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
        
//         {/* Geometric Pattern */}
//         <div className="absolute inset-0 opacity-5">
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.15)_1px,transparent_0)] bg-[length:24px_24px]"></div>
//         </div>
//       </div>

//       {/* Floating Elements */}
//       <div className="absolute inset-0">
//         {[...Array(6)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute text-purple-200/30"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//             }}
//           >
//             <FaPaw className="text-3xl" />
//           </div>
//         ))}
//       </div>

//       <div className="relative z-10 w-full max-w-6xl">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           {/* Left Side - Branding & Info */}
//           <div className="text-center lg:text-left">
//             <div className="flex items-center justify-center lg:justify-start space-x-4 mb-6">
//               <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
//                 <FaRobot className="w-8 h-8 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-4xl font-bold text-gray-900">AlphaCue</h1>
//                 <p className="text-lg text-purple-600 font-semibold">AI Veterinary Assistant</p>
//               </div>
//             </div>
            
//             <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
//               Start Your Pet's 
//               <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> Health Journey</span>
//             </h2>
            
//             <p className="text-xl text-gray-600 mb-8 leading-relaxed">
//               Join thousands of pet owners who trust AlphaCue AI Vet for comprehensive 
//               pet healthcare monitoring and AI-powered insights.
//             </p>

//             {/* Features List */}
//             <div className="space-y-4 mb-8">
//               {[
//                 { icon: FaHeartbeat, text: "AI-Powered Health Analysis", color: "text-red-500" },
//                 { icon: FaStethoscope, text: "24/7 Virtual Vet Support", color: "text-green-500" },
//                 { icon: FaShieldAlt, text: "Secure Health Records", color: "text-blue-500" },
//                 { icon: FaRobot, text: "Smart Symptom Checker", color: "text-purple-500" }
//               ].map((feature, index) => (
//                 <div key={index} className="flex items-center space-x-3">
//                   <feature.icon className={`w-5 h-5 ${feature.color}`} />
//                   <span className="text-gray-700 font-medium">{feature.text}</span>
//                 </div>
//               ))}
//             </div>

//             {/* Stats */}
//             {/* <div className="flex space-x-8 text-center">
//               <div>
//                 <div className="text-2xl font-bold text-gray-900">50K+</div>
//                 <div className="text-sm text-gray-600">Happy Pets</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-gray-900">99.2%</div>
//                 <div className="text-sm text-gray-600">Accuracy Rate</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-gray-900">500+</div>
//                 <div className="text-sm text-gray-600">Vet Partners</div>
//               </div>
//             </div> */}
//           </div>

//           {/* Right Side - Registration Form */}
//           <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
//             {/* Form Header */}
//             <div className="text-center mb-8">
//               <h3 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h3>
//               <p className="text-gray-600">Join AlphaCue AI Vet today</p>
//             </div>

//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//               {/* Full Name Field */}
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-gray-700">Full Name</label>
//                 <div className="relative group">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <FaUser className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
//                   </div>
//                   <input
//                     type="text"
//                     {...register('fullName', {
//                       required: 'Full name is required',
//                       minLength: {
//                         value: 2,
//                         message: 'Name must be at least 2 characters'
//                       }
//                     })}
//                     className="w-full pl-10 pr-4 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
//                     placeholder="Enter your full name"
//                   />
//                 </div>
//                 {errors.fullName && (
//                   <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
//                     <span>⚠</span>
//                     <span>{errors.fullName.message}</span>
//                   </p>
//                 )}
//               </div>

//               {/* Email Field */}
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-gray-700">Email Address</label>
//                 <div className="relative group">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <FaEnvelope className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
//                   </div>
//                   <input
//                     type="email"
//                     {...register('email', {
//                       required: 'Email is required',
//                       pattern: {
//                         value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
//                         message: 'Invalid email address'
//                       }
//                     })}
//                     className="w-full pl-10 pr-4 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
//                     placeholder="Enter your email"
//                   />
//                 </div>
//                 {errors.email && (
//                   <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
//                     <span>⚠</span>
//                     <span>{errors.email.message}</span>
//                   </p>
//                 )}
//               </div>

//               {/* Password Field */}
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-gray-700">Password</label>
//                 <div className="relative group">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <FaLock className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
//                   </div>
//                   <input
//                     type={showPassword ? 'text' : 'password'}
//                     {...register('password', {
//                       required: 'Password is required',
//                       minLength: {
//                         value: 8,
//                         message: 'Password must be at least 8 characters'
//                       },
//                       pattern: {
//                         value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
//                         message: 'Must include lowercase, uppercase, and number'
//                       }
//                     })}
//                     className="w-full pl-10 pr-12 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
//                     placeholder="Create a strong password"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
//                   >
//                     {showPassword ? <FaEyeSlash className="h-5 w-5" /> : <FaEye className="h-5 w-5" />}
//                   </button>
//                 </div>
                
//                 {/* Password Strength Meter */}
//                 {password && (
//                   <div className="space-y-2 mt-2">
//                     <div className="w-full bg-gray-200 rounded-full h-2">
//                       <div 
//                         className={`h-2 rounded-full transition-all duration-500 ${strengthInfo.color}`}
//                         style={{ width: `${strengthInfo.strength}%` }}
//                       ></div>
//                     </div>
//                     <p className={`text-xs font-medium ${strengthInfo.color.replace('bg-', 'text-')}`}>
//                       Password strength: {strengthInfo.text}
//                     </p>
//                   </div>
//                 )}

//                 {errors.password && (
//                   <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
//                     <span>⚠</span>
//                     <span>{errors.password.message}</span>
//                   </p>
//                 )}
//               </div>

//               {/* Confirm Password Field */}
//               <div className="space-y-2">
//                 <label className="text-sm font-medium text-gray-700">Confirm Password</label>
//                 <div className="relative group">
//                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                     <FaLock className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
//                   </div>
//                   <input
//                     type={showConfirmPassword ? 'text' : 'password'}
//                     {...register('confirmPassword', {
//                       required: 'Please confirm your password',
//                       validate: value => value === password || 'Passwords do not match'
//                     })}
//                     className="w-full pl-10 pr-12 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
//                     placeholder="Confirm your password"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                     className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
//                   >
//                     {showConfirmPassword ? <FaEyeSlash className="h-5 w-5" /> : <FaEye className="h-5 w-5" />}
//                   </button>
//                 </div>
//                 {errors.confirmPassword && (
//                   <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
//                     <span>⚠</span>
//                     <span>{errors.confirmPassword.message}</span>
//                   </p>
//                 )}
//               </div>

//               {/* Terms and Conditions */}
//               <div className="space-y-4">
//                 <label className="flex items-start space-x-3">
//                   <input
//                     type="checkbox"
//                     {...register('terms', {
//                       required: 'You must accept the terms and conditions'
//                     })}
//                     className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500 border-gray-300 mt-1"
//                   />
//                   <span className="text-sm text-gray-600">
//                     I agree to the{' '}
//                     <Link to="/terms" className="text-purple-600 hover:text-purple-700 font-medium">
//                       Terms of Service
//                     </Link>{' '}
//                     and{' '}
//                     <Link to="/privacy" className="text-purple-600 hover:text-purple-700 font-medium">
//                       Privacy Policy
//                     </Link>
//                   </span>
//                 </label>
//                 {errors.terms && (
//                   <p className="text-red-500 text-sm flex items-center space-x-1">
//                     <span>⚠</span>
//                     <span>{errors.terms.message}</span>
//                   </p>
//                 )}

//                 <label className="flex items-start space-x-3">
//                   <input
//                     type="checkbox"
//                     {...register('newsletter')}
//                     className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500 border-gray-300 mt-1"
//                   />
//                   <span className="text-sm text-gray-600">
//                     Send me product updates, pet care tips, and health insights
//                   </span>
//                 </label>
//               </div>

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className={`w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform transition-all duration-200 flex items-center justify-center space-x-2 ${
//                   isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
//                 }`}
//               >
//                 {isLoading ? (
//                   <>
//                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     <span>Creating account...</span>
//                   </>
//                 ) : (
//                   <>
//                     <FaCheck className="w-4 h-4" />
//                     <span>Create Account</span>
//                     <FaArrowRight className="w-4 h-4" />
//                   </>
//                 )}
//               </button>
//             </form>

//             {/* Divider */}
//             <div className="relative my-8">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-gray-300"></div>
//               </div>
//               <div className="relative flex justify-center text-sm">
//                 <span className="px-3 bg-white text-gray-500">Or sign up with</span>
//               </div>
//             </div>

//             {/* Social Login Buttons */}
//             <div className="grid grid-cols-2 gap-4">
//               <button
//                 type="button"
//                 className="flex items-center justify-center space-x-3 bg-white border border-gray-300 text-gray-700 py-3 rounded-2xl font-medium hover:bg-gray-50 transition-all duration-200 hover:shadow-md hover:border-gray-400"
//               >
//                 <FaGoogle className="w-5 h-5 text-red-500" />
//                 <span>Google</span>
//               </button>
//               <button
//                 type="button"
//                 className="flex items-center justify-center space-x-3 bg-white border border-gray-300 text-gray-700 py-3 rounded-2xl font-medium hover:bg-gray-50 transition-all duration-200 hover:shadow-md hover:border-gray-400"
//               >
//                 <FaGithub className="w-5 h-5 text-gray-800" />
//                 <span>GitHub</span>
//               </button>
//             </div>

//             {/* Sign In Link */}
//             <div className="text-center mt-8 pt-6 border-t border-gray-200">
//               <p className="text-gray-600">
//                 Already have an account?{' '}
//                 <Link
//                   to="/login"
//                   className="text-purple-600 hover:text-purple-700 font-semibold transition-colors inline-flex items-center space-x-1"
//                 >
//                   <span>Sign in here</span>
//                   <FaArrowRight className="w-3 h-3" />
//                 </Link>
//               </p>
//             </div>
//           </div>
//         </div>

       
//       </div>
//     </div>
//   );
// };

// export default PremiumRegisterForm;

























import { useForm } from 'react-hook-form';
import { FaRobot, FaEye, FaEyeSlash, FaUser, FaLock, FaPaw, FaGoogle, FaGithub, FaArrowRight, FaShieldAlt, FaHeartbeat, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Authintication/AuthProvider';
import { useContext, useState } from 'react';

const PremiumRegisterForm = () => {
  const { createAccount } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError('');
    
    try {
      // Remove confirmPassword and terms from data before sending
      const { confirmPassword, terms, ...registrationData } = data;
      
      console.log('Registration data:', registrationData);
      
      // Register user - adjust based on your AuthProvider's userRegister signature
      // Most auth systems only accept email and password initially
       createAccount(
        registrationData.email,
        registrationData.password,
        registrationData.fullName || '', // Add fallback values
        registrationData.phone || '',
        registrationData.address || ''
      );
      
      alert('Registration Successful!');
      navigate('/login'); // Redirect to login page after registration
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = error.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-10 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center p-10 min-h-screen">
      {/* Add custom CSS for animation delays */}
      <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Gradient Orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
        
        {/* Geometric Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.15)_1px,transparent_0)] bg-[length:24px_24px]"></div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-purple-200/30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 2}s`,
            }}
          >
            <FaPaw className="text-3xl" />
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding & Info */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                <FaRobot className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900">AlphaCue</h1>
                <p className="text-lg text-purple-600 font-semibold">AI Veterinary Assistant</p>
              </div>
            </div>
            
            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Start Your Pet's 
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> Health Journey</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of pet owners who trust AlphaCue for their pet's wellbeing. 
              Get AI-powered insights and professional guidance from day one.
            </p>

            {/* Features List */}
            <div className="space-y-4 mb-8">
              {[
                { icon: FaHeartbeat, text: "AI Health Analysis", color: "text-red-500" },
                { icon: FaShieldAlt, text: "Secure Health Records", color: "text-green-500" },
                { icon: FaRobot, text: "24/7 Virtual Assistant", color: "text-blue-500" },
                { icon: FaPaw, text: "Multi-Pet Profiles", color: "text-purple-500" }
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <feature.icon className={`w-5 h-5 ${feature.color}`} />
                  <span className="text-gray-700 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex space-x-6 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Happy Pets</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">99.2%</div>
                <div className="text-sm text-gray-600">Accuracy</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>
          </div>

          {/* Right Side - Registration Form */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8">
            {/* Form Header */}
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h3>
              <p className="text-gray-600">Start managing your pet's health today</p>
            </div>

            {/* Display error message if any */}
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-2xl">
                <p className="text-red-600 text-center font-medium">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Full Name Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    {...register('fullName', {
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Name must be at least 2 characters'
                      }
                    })}
                    className="w-full pl-10 pr-4 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                    placeholder="Enter your full name"
                  />
                </div>
                {errors.fullName && (
                  <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
                    <span>⚠</span>
                    <span>{errors.fullName.message}</span>
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaEnvelope className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  </div>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="w-full pl-10 pr-4 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                    placeholder="Enter your email"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
                    <span>⚠</span>
                    <span>{errors.email.message}</span>
                  </p>
                )}
              </div>

              {/* Phone Field - Made Optional */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Phone Number (Optional)</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaPhone className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  </div>
                  <input
                    type="tel"
                    {...register('phone', {
                      pattern: {
                        value: /^[+]?[\d\s\-()]+$/,
                        message: 'Invalid phone number'
                      }
                    })}
                    className="w-full pl-10 pr-4 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                    placeholder="Enter your phone number"
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
                    <span>⚠</span>
                    <span>{errors.phone.message}</span>
                  </p>
                )}
              </div>

              {/* Address Field - Made Optional */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Address (Optional)</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaMapMarkerAlt className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    {...register('address')}
                    className="w-full pl-10 pr-4 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                    placeholder="Enter your address"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('password', {
                      required: 'Password is required',
                      minLength: {
                        value: 6, // Changed to 6 for better UX
                        message: 'Password must be at least 6 characters'
                      }
                      // Removed complex pattern for simplicity
                    })}
                    className="w-full pl-10 pr-12 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                    placeholder="Create a password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <FaEyeSlash className="h-5 w-5" /> : <FaEye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
                    <span>⚠</span>
                    <span>{errors.password.message}</span>
                  </p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Must be at least 6 characters long
                </p>
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Confirm Password</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaLock className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  </div>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    {...register('confirmPassword', {
                      required: 'Please confirm your password',
                      validate: value => value === password || 'Passwords do not match'
                    })}
                    className="w-full pl-10 pr-12 py-4 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showConfirmPassword ? <FaEyeSlash className="h-5 w-5" /> : <FaEye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
                    <span>⚠</span>
                    <span>{errors.confirmPassword.message}</span>
                  </p>
                )}
              </div>

              {/* Terms & Conditions */}
              <div className="space-y-2">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register('terms', {
                      required: 'You must accept the terms and conditions'
                    })}
                    className="w-4 h-4 mt-1 text-purple-600 rounded focus:ring-purple-500 border-gray-300"
                  />
                  <span className="text-sm text-gray-600">
                    I agree to the{' '}
                    <Link to="/terms" className="text-purple-600 hover:text-purple-700 font-medium">
                      Terms & Conditions
                    </Link>
                    {' '}and{' '}
                    <Link to="/privacy" className="text-purple-600 hover:text-purple-700 font-medium">
                      Privacy Policy
                    </Link>
                  </span>
                </label>
                {errors.terms && (
                  <p className="text-red-500 text-sm flex items-center space-x-1 mt-1">
                    <span>⚠</span>
                    <span>{errors.terms.message}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform transition-all duration-200 flex items-center justify-center space-x-2 ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02]'
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <FaArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white text-gray-500">Or sign up with</span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => alert('Google signup coming soon!')}
                className="flex items-center justify-center space-x-3 bg-white border border-gray-300 text-gray-700 py-3 rounded-2xl font-medium hover:bg-gray-50 transition-all duration-200 hover:shadow-md hover:border-gray-400"
              >
                <FaGoogle className="w-5 h-5 text-red-500" />
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => alert('GitHub signup coming soon!')}
                className="flex items-center justify-center space-x-3 bg-white border border-gray-300 text-gray-700 py-3 rounded-2xl font-medium hover:bg-gray-50 transition-all duration-200 hover:shadow-md hover:border-gray-400"
              >
                <FaGithub className="w-5 h-5 text-gray-800" />
                <span>GitHub</span>
              </button>
            </div>

            {/* Login Link */}
            <div className="text-center mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-purple-600 hover:text-purple-700 font-semibold transition-colors inline-flex items-center space-x-1"
                >
                  <span>Sign in</span>
                  <FaArrowRight className="w-3 h-3" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumRegisterForm;

