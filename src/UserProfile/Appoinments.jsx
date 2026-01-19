



import { useState } from 'react';
import { FaCalendarAlt, FaClock, FaUserMd, FaHospital, FaStethoscope, FaPhone, FaMapMarkerAlt, FaVideo, FaCheckCircle, FaTimesCircle, FaExclamationCircle, FaFilter, FaSearch, FaPlus, FaEdit, FaTrash, FaPrint, FaShare, FaBell, FaCalendarPlus, FaHistory, FaSync, FaArrowRight } from 'react-icons/fa';

const Appointments = () => {
  const [activeTab, setActiveTab] = useState('book');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [appointmentNotes, setAppointmentNotes] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock Data
  const doctors = [
    { id: 1, name: 'Dr. Sarah Johnson', specialization: 'Dermatology', available: true, rating: 4.8, image: '👩‍⚕️' },
    { id: 2, name: 'Dr. Michael Chen', specialization: 'Surgery', available: true, rating: 4.9, image: '👨‍⚕️' },
    { id: 3, name: 'Dr. Emily Davis', specialization: 'Dentistry', available: false, rating: 4.7, image: '👩‍⚕️' },
    { id: 4, name: 'Dr. Robert Wilson', specialization: 'Internal Medicine', available: true, rating: 4.6, image: '👨‍⚕️' },
  ];

  const services = [
    { id: 1, name: 'General Checkup', duration: '30 min', price: '$50' },
    { id: 2, name: 'Vaccination', duration: '15 min', price: '$30' },
    { id: 3, name: 'Dental Cleaning', duration: '45 min', price: '$80' },
    { id: 4, name: 'Surgery Consultation', duration: '60 min', price: '$120' },
    { id: 5, name: 'Emergency Visit', duration: 'Variable', price: '$200+' },
    { id: 6, name: 'Follow-up Visit', duration: '20 min', price: '$40' },
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM'
  ];

  const appointments = [
    {
      id: 1,
      petName: 'Buddy',
      doctor: 'Dr. Sarah Johnson',
      service: 'General Checkup',
      date: '2024-01-20',
      time: '10:00 AM',
      status: 'confirmed',
      type: 'in-person',
      notes: 'Annual checkup'
    },
    {
      id: 2,
      petName: 'Whiskers',
      doctor: 'Dr. Michael Chen',
      service: 'Vaccination',
      date: '2024-01-22',
      time: '02:30 PM',
      status: 'pending',
      type: 'telemedicine',
      notes: 'Rabies vaccine'
    },
    {
      id: 3,
      petName: 'Max',
      doctor: 'Dr. Emily Davis',
      service: 'Dental Cleaning',
      date: '2024-01-18',
      time: '11:15 AM',
      status: 'completed',
      type: 'in-person',
      notes: 'Regular dental maintenance'
    },
    {
      id: 4,
      petName: 'Luna',
      doctor: 'Dr. Robert Wilson',
      service: 'Surgery Consultation',
      date: '2024-01-25',
      time: '03:45 PM',
      status: 'cancelled',
      type: 'in-person',
      notes: 'Knee surgery discussion'
    },
  ];

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !selectedService || !selectedDoctor) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful booking
    const newAppointment = {
      id: Date.now(),
      petName: 'Buddy', // In real app, this would come from user's pet selection
      doctor: doctors.find(d => d.id === parseInt(selectedDoctor))?.name,
      service: services.find(s => s.id === parseInt(selectedService))?.name,
      date: selectedDate,
      time: selectedTime,
      status: 'pending',
      type: 'in-person',
      notes: appointmentNotes
    };

    alert('Appointment booked successfully! You will receive a confirmation email.');
    resetForm();
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setSelectedDate(new Date().toISOString().split('T')[0]);
    setSelectedTime('');
    setSelectedService('');
    setSelectedDoctor('');
    setAppointmentNotes('');
  };

  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const getStatusBadge = (status) => {
    const styles = {
      confirmed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-blue-100 text-blue-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    
    const icons = {
      confirmed: <FaCheckCircle className="w-4 h-4" />,
      pending: <FaExclamationCircle className="w-4 h-4" />,
      completed: <FaCheckCircle className="w-4 h-4" />,
      cancelled: <FaTimesCircle className="w-4 h-4" />
    };

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2 ${styles[status]}`}>
        {icons[status]}
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const filteredAppointments = filterStatus === 'all' 
    ? appointments 
    : appointments.filter(app => app.status === filterStatus);

  return (
    <div className="min-h-screen mt-15 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Add animation styles */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        .animate-pulse {
          animation: pulse 3s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

      {/* Animated Background Elements */}
      {/* <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div> */}

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <FaCalendarAlt className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Veterinary <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Appointments</span>
              </h1>
              <p className="text-lg text-gray-600 mt-2">Schedule and manage your pet's healthcare</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-blue-600">{appointments.length}</div>
              <div className="text-sm text-gray-600">Total Appointments</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-green-600">
                {appointments.filter(a => a.status === 'confirmed').length}
              </div>
              <div className="text-sm text-gray-600">Confirmed</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-yellow-600">
                {appointments.filter(a => a.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-gray-600">Telemedicine</div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Appointment Booking */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              {/* Tabs */}
              <div className="flex space-x-2 mb-8">
                <button
                  onClick={() => setActiveTab('book')}
                  className={`flex items-center space-x-3 px-6 py-3 rounded-2xl transition-all duration-200 ${
                    activeTab === 'book'
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FaCalendarPlus className="w-5 h-5" />
                  <span className="font-semibold">Book Appointment</span>
                </button>
                <button
                  onClick={() => setActiveTab('history')}
                  className={`flex items-center space-x-3 px-6 py-3 rounded-2xl transition-all duration-200 ${
                    activeTab === 'history'
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FaHistory className="w-5 h-5" />
                  <span className="font-semibold">Appointment History</span>
                </button>
              </div>

              {activeTab === 'book' ? (
                <form onSubmit={handleBookAppointment} className="space-y-8">
                  {/* Step 1: Select Service */}
                  <div>
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">1</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Select Service</h3>
                        <p className="text-gray-600">Choose the type of care your pet needs</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {services.map((service) => (
                        <div
                          key={service.id}
                          onClick={() => setSelectedService(service.id.toString())}
                          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                            selectedService === service.id.toString()
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{service.name}</h4>
                            <span className="text-sm font-medium text-blue-600">{service.price}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <FaClock className="w-3 h-3 mr-2" />
                            <span>{service.duration}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Select Doctor */}
                  <div>
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">2</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Choose Veterinarian</h3>
                        <p className="text-gray-600">Select your preferred doctor</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {doctors.map((doctor) => (
                        <div
                          key={doctor.id}
                          onClick={() => doctor.available && setSelectedDoctor(doctor.id.toString())}
                          className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                            doctor.available 
                              ? `cursor-pointer ${selectedDoctor === doctor.id.toString() ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`
                              : 'border-gray-200 bg-gray-100 opacity-60 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-start space-x-4">
                            <div className="text-3xl">{doctor.image}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold text-gray-900">{doctor.name}</h4>
                                {doctor.available ? (
                                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                    Available
                                  </span>
                                ) : (
                                  <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-medium">
                                    Unavailable
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center text-sm text-gray-600 mb-2">
                                <FaStethoscope className="w-3 h-3 mr-2" />
                                <span>{doctor.specialization}</span>
                              </div>
                              <div className="flex items-center text-sm">
                                <span className="text-yellow-500">⭐ {doctor.rating}</span>
                                <span className="mx-2 text-gray-300">•</span>
                                <span className="text-gray-600">150+ reviews</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Select Date & Time */}
                  <div>
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">3</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Select Date & Time</h3>
                        <p className="text-gray-600">Choose a convenient slot for your visit</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Date Selection */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                          <FaCalendarAlt className="inline w-4 h-4 mr-2 text-blue-500" />
                          Select Date
                        </label>
                        <div className="bg-gray-50 rounded-2xl p-6">
                          <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full p-3 bg-white border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                          <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                            <p className="text-sm font-medium text-gray-900">{formatDate(selectedDate)}</p>
                            <p className="text-xs text-gray-600">Selected date</p>
                          </div>
                        </div>
                      </div>

                      {/* Time Selection */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                          <FaClock className="inline w-4 h-4 mr-2 text-blue-500" />
                          Select Time Slot
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {timeSlots.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={`p-3 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                                selectedTime === time
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Appointment Details */}
                  <div>
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">4</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Appointment Details</h3>
                        <p className="text-gray-600">Add notes and select appointment type</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {/* Appointment Type */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Appointment Type
                        </label>
                        <div className="flex space-x-4">
                          <button
                            type="button"
                            className={`flex-1 flex items-center justify-center space-x-3 p-4 rounded-2xl border-2 transition-all duration-200 border-blue-500 bg-blue-50`}
                          >
                            <FaHospital className="w-5 h-5 text-blue-600" />
                            <div className="text-left">
                              <p className="font-semibold text-gray-900">In-Person Visit</p>
                              <p className="text-sm text-gray-600">Visit our clinic</p>
                            </div>
                          </button>
                          <button
                            type="button"
                            className={`flex-1 flex items-center justify-center space-x-3 p-4 rounded-2xl border-2 transition-all duration-200 border-gray-200 hover:border-blue-300`}
                          >
                            <FaVideo className="w-5 h-5 text-purple-600" />
                            <div className="text-left">
                              <p className="font-semibold text-gray-900">Telemedicine</p>
                              <p className="text-sm text-gray-600">Video consultation</p>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Additional Notes */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Additional Notes (Optional)
                        </label>
                        <textarea
                          value={appointmentNotes}
                          onChange={(e) => setAppointmentNotes(e.target.value)}
                          placeholder="Any specific concerns or notes for the veterinarian..."
                          className="w-full h-32 p-4 bg-gray-50 border-2 border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                          rows="4"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`flex-1 min-w-[200px] bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 px-8 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform transition-all duration-200 flex items-center justify-center space-x-3 ${
                        isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02]'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <FaSync className="w-5 h-5 animate-spin" />
                          <span>Booking Appointment...</span>
                        </>
                      ) : (
                        <>
                          <FaCalendarAlt className="w-5 h-5" />
                          <span>Book Appointment</span>
                        </>
                      )}
                    </button>
                    
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
                    >
                      <FaSync className="inline w-4 h-4 mr-2" />
                      Reset Form
                    </button>
                  </div>
                </form>
              ) : (
                /* Appointment History Tab */
                <div className="space-y-6">
                  {/* Filters */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setFilterStatus('all')}
                        className={`px-4 py-2 rounded-xl font-medium ${
                          filterStatus === 'all'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        All
                      </button>
                      <button
                        onClick={() => setFilterStatus('confirmed')}
                        className={`px-4 py-2 rounded-xl font-medium flex items-center space-x-2 ${
                          filterStatus === 'confirmed'
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <FaCheckCircle className="w-4 h-4" />
                        <span>Confirmed</span>
                      </button>
                      <button
                        onClick={() => setFilterStatus('pending')}
                        className={`px-4 py-2 rounded-xl font-medium flex items-center space-x-2 ${
                          filterStatus === 'pending'
                            ? 'bg-yellow-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <FaExclamationCircle className="w-4 h-4" />
                        <span>Pending</span>
                      </button>
                      <button
                        onClick={() => setFilterStatus('completed')}
                        className={`px-4 py-2 rounded-xl font-medium flex items-center space-x-2 ${
                          filterStatus === 'completed'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        <FaCheckCircle className="w-4 h-4" />
                        <span>Completed</span>
                      </button>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search appointments..."
                          className="pl-10 pr-4 py-2 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Appointments List */}
                  <div className="space-y-4">
                    {filteredAppointments.map((appointment) => (
                      <div key={appointment.id} className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center space-x-4 mb-3">
                              {getStatusBadge(appointment.status)}
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                appointment.type === 'in-person'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-purple-100 text-purple-800'
                              }`}>
                                {appointment.type === 'in-person' ? '🏥 In-Person' : '📱 Telemedicine'}
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                              <div>
                                <p className="text-sm text-gray-600">Pet</p>
                                <p className="font-semibold text-gray-900">{appointment.petName}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Veterinarian</p>
                                <p className="font-semibold text-gray-900">{appointment.doctor}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Service</p>
                                <p className="font-semibold text-gray-900">{appointment.service}</p>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-600">Date & Time</p>
                                <p className="font-semibold text-gray-900">
                                  {formatDate(appointment.date)} at {appointment.time}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Notes</p>
                                <p className="text-gray-900">{appointment.notes}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex space-x-2">
                            {appointment.status === 'pending' && (
                              <>
                                <button className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors">
                                  Confirm
                                </button>
                                <button className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
                                  Cancel
                                </button>
                              </>
                            )}
                            <button className="p-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition-colors">
                              <FaEdit className="w-4 h-4 text-gray-700" />
                            </button>
                            <button className="p-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition-colors">
                              <FaTrash className="w-4 h-4 text-gray-700" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Clinic Information */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl shadow-2xl border border-white/20 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Clinic Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <FaMapMarkerAlt className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-600">123 Pet Care Avenue</p>
                      <p className="text-gray-600">San Francisco, CA 94107</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <FaPhone className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Contact</p>
                      <p className="text-gray-600">(555) 123-4567</p>
                      <p className="text-gray-600">emergency@petcare.com</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                      <FaClock className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Hours</p>
                      <p className="text-gray-600">Mon-Fri: 8:00 AM - 8:00 PM</p>
                      <p className="text-gray-600">Sat-Sun: 9:00 AM - 6:00 PM</p>
                      <p className="text-sm text-blue-600 font-medium">24/7 Emergency Services</p>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-xl p-4">
                    <p className="font-semibold text-gray-900 mb-2">Emergency Protocol</p>
                    <p className="text-sm text-gray-600">
                      For after-hours emergencies, call our emergency line at (555) 911-PETS.
                      Our on-call veterinarians are available 24/7.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions & Upcoming */}
          <div className="lg:col-span-1">
            {/* Quick Actions */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
              
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl hover:from-blue-100 hover:to-cyan-100 transition-all duration-200 group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                      <FaVideo className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Telemedicine Visit</p>
                      <p className="text-sm text-gray-600">Start video consultation</p>
                    </div>
                  </div>
                  <FaArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                </button>
                
                <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl hover:from-green-100 hover:to-emerald-100 transition-all duration-200 group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                      <FaBell className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Set Reminders</p>
                      <p className="text-sm text-gray-600">Medication & appointment alerts</p>
                    </div>
                  </div>
                  <FaArrowRight className="w-4 h-4 text-gray-400 group-hover:text-green-600" />
                </button>
                
                <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl hover:from-purple-100 hover:to-pink-100 transition-all duration-200 group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                      <FaPrint className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Print Records</p>
                      <p className="text-sm text-gray-600">Medical history & prescriptions</p>
                    </div>
                  </div>
                  <FaArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600" />
                </button>
                
                <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl hover:from-orange-100 hover:to-red-100 transition-all duration-200 group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                      <FaHospital className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">Emergency Contact</p>
                      <p className="text-sm text-gray-600">Immediate assistance</p>
                    </div>
                  </div>
                  <FaArrowRight className="w-4 h-4 text-gray-400 group-hover:text-orange-600" />
                </button>
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl border border-white/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Upcoming Appointments</h3>
                <span className="text-sm text-gray-500">Next 7 days</span>
              </div>

              <div className="space-y-4">
                {appointments
                  .filter(app => ['confirmed', 'pending'].includes(app.status))
                  .slice(0, 3)
                  .map((appointment) => (
                    <div key={appointment.id} className="bg-white rounded-2xl p-4 border border-gray-200">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold text-gray-900">{appointment.petName}</p>
                          <p className="text-sm text-gray-600">{appointment.service}</p>
                        </div>
                        {getStatusBadge(appointment.status)}
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-sm text-gray-600">
                          <FaUserMd className="w-3 h-3 mr-2 flex-shrink-0" />
                          <span className="truncate">{appointment.doctor}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <FaCalendarAlt className="w-3 h-3 mr-2 flex-shrink-0" />
                          <span>{formatDate(appointment.date)}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <FaClock className="w-3 h-3 mr-2 flex-shrink-0" />
                          <span>{appointment.time}</span>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex space-x-2">
                          <button className="flex-1 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
                            View Details
                          </button>
                          <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                            Reschedule
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                
                {appointments.filter(app => ['confirmed', 'pending'].includes(app.status)).length === 0 && (
                  <div className="text-center py-8">
                    <FaCalendarAlt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No upcoming appointments</p>
                    <p className="text-sm text-gray-400">Schedule your next visit</p>
                  </div>
                )}
              </div>

              {/* Add to Calendar */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="w-full flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl font-semibold hover:shadow-lg transition-all duration-200">
                  <FaCalendarAlt className="w-4 h-4" />
                  <span>Add to Calendar</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>⏰ Need to reschedule? You can modify appointments up to 24 hours in advance.</p>
          <p className="mt-1">📞 Emergency services available 24/7 at (555) 911-PETS</p>
        </div>
      </div>
    </div>
  );
};

export default Appointments;