

import { useContext, useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaw, FaRobot, FaCalendarAlt, FaEdit, FaSave, FaTimes, FaCamera, FaShieldAlt, FaHeartbeat, FaStethoscope, FaPlus, FaTrash } from 'react-icons/fa';
import { AuthContext } from '../Authintication/AuthProvider';

const PremiumProfilePage = () => {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [activePetIndex, setActivePetIndex] = useState(0);
  const [showAddPetForm, setShowAddPetForm] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const [pets, setPets] = useState(user?.pets || [
    {
      id: 1,
      name: 'Buddy',
      type: 'dog',
      breed: 'Golden Retriever',
      age: '3 years',
      weight: '65 lbs',
      gender: 'Male',
      avatar: '🐕',
      medicalHistory: ['Vaccinated', 'Neutered'],
      lastCheckup: '2024-01-10'
    },
    {
      id: 2,
      name: 'Whiskers',
      type: 'cat',
      breed: 'Siamese',
      age: '2 years',
      weight: '8 lbs',
      gender: 'Female',
      avatar: '🐈',
      medicalHistory: ['Vaccinated', 'Spayed'],
      lastCheckup: '2024-01-05'
    }
  ]);

  const [newPet, setNewPet] = useState({
    name: '',
    type: '',
    breed: '',
    age: '',
    weight: '',
    gender: '',
    avatar: '🐕',
    medicalHistory: []
  });

  // Mock appointments data grouped by pet
  // const appointments = {
  //   1: [
  //     { id: 1, date: '2024-01-15', time: '10:00 AM', vet: 'Dr. Sarah Johnson', type: 'Regular Checkup', status: 'Completed' },
  //     { id: 2, date: '2024-01-20', time: '2:30 PM', vet: 'Dr. Mike Chen', type: 'Vaccination', status: 'Upcoming' }
  //   ],
  //   2: [
  //     { id: 3, date: '2024-01-25', time: '11:15 AM', vet: 'Dr. Emily Davis', type: 'Dental Cleaning', status: 'Scheduled' }
  //   ]
  // };

  // Mock health records grouped by pet
  // const healthRecords = {
  //   1: [
  //     { id: 1, date: '2024-01-10', type: 'AI Health Scan', result: 'Excellent Health', details: 'All vitals normal' },
  //     { id: 2, date: '2023-12-15', type: 'Vaccination', result: 'Completed', details: 'Rabies vaccine administered' }
  //   ],
  //   2: [
  //     { id: 3, date: '2023-11-20', type: 'Blood Test', result: 'Normal', details: 'Complete blood count within range' }
  //   ]
  // };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePetInputChange = (e) => {
    const { name, value } = e.target;
    setNewPet(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    console.log('Saving profile:', formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      fullName: user?.fullName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
    });
    setIsEditing(false);
  };

  const handleAddPet = () => {
    if (newPet.name && newPet.type) {
      const petWithId = {
        ...newPet,
        id: Date.now(), // Simple ID generation
        lastCheckup: new Date().toISOString().split('T')[0]
      };
      setPets(prev => [...prev, petWithId]);
      setNewPet({
        name: '',
        type: '',
        breed: '',
        age: '',
        weight: '',
        gender: '',
        avatar: '🐕',
        medicalHistory: []
      });
      setShowAddPetForm(false);
      setActivePetIndex(pets.length); // Switch to the new pet
    }
  };

  const handleRemovePet = (petId) => {
    setPets(prev => prev.filter(pet => pet.id !== petId));
    if (activePetIndex >= pets.length - 1) {
      setActivePetIndex(Math.max(0, pets.length - 2));
    }
  };

 

  const getUserInitials = () => {
    if (user?.fullName) {
      return user.fullName
        .split(' ')
        .map(name => name[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return user?.email[0]?.toUpperCase() || 'U';
  };

  const activePet = pets[activePetIndex];
  // const activePetAppointments = appointments[activePet?.id] || [];
  // const activePetHealthRecords = healthRecords[activePet?.id] || [];

  return (
    <div className="min-h-screen mt-15 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Profile</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage your account and track your pets' health journeys
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/20 p-6 sticky top-8">
              {/* User Card */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-lg">
                    {getUserInitials()}
                  </div>
                  <button className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                    <FaCamera className="w-4 h-4 text-purple-600" />
                  </button>
                </div>
                <h2 className="text-xl font-bold text-gray-900">{user?.fullName || 'User'}</h2>
                <p className="text-gray-600 text-sm">{user?.email}</p>
                <div className="flex items-center justify-center space-x-1 mt-2">
                  <FaShieldAlt className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-green-600 font-medium">Verified Account</span>
                </div>
              </div>


              {/* Navigation */}
              <nav className="space-y-2">
                {[
                  { id: 'profile', label: 'Profile Info', icon: FaUser },
                  // { id: 'appointments', label: 'Appointments', icon: FaCalendarAlt },
                  // { id: 'health', label: 'Health Records', icon: FaHeartbeat },
                  // { id: 'settings', label: 'Settings', icon: FaRobot }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-left transition-all duration-200 ${
                      activeTab === item.id
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
              {/* Pets Selection */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Your Pets</h3>
                  <button
                    onClick={() => setShowAddPetForm(true)}
                    className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors"
                  >
                    <FaPlus className="w-3 h-3" />
                  </button>
                </div>
                <div className="space-y-2">
                  {pets.map((pet, index) => (
                    <button
                      key={pet.id}
                      onClick={() => setActivePetIndex(index)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-2xl text-left transition-all duration-200 ${
                        activePetIndex === index
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                      }`}
                    >
                      <span className="text-2xl">{pet.avatar}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{pet.name}</p>
                        <p className="text-xs opacity-75 truncate capitalize">{pet.type} • {pet.breed}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>


              {/* Stats */}
              <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl border border-purple-100">
                <div className=" text-center">
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{pets.length}</div>
                    <div className="text-xs text-gray-600">Pets</div>
                  </div>
                  {/* <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {Object.values(appointments).flat().length}
                    </div>
                    <div className="text-xs text-gray-600">Appointments</div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Add Pet Form Modal */}
            {showAddPetForm && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Add New Pet</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Pet Name</label>
                      <input
                        type="text"
                        name="name"
                        value={newPet.name}
                        onChange={handlePetInputChange}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter pet name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Pet Type</label>
                      <select
                        name="type"
                        value={newPet.type}
                        onChange={handlePetInputChange}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="">Select pet type</option>
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                        <option value="bird">Bird</option>
                        <option value="rabbit">Rabbit</option>
                        <option value="fish">Fish</option>
                        <option value="hamster">Hamster</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Breed</label>
                      <input
                        type="text"
                        name="breed"
                        value={newPet.breed}
                        onChange={handlePetInputChange}
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter breed"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                        <input
                          type="text"
                          name="age"
                          value={newPet.age}
                          onChange={handlePetInputChange}
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="e.g., 3 years"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
                        <input
                          type="text"
                          name="weight"
                          value={newPet.weight}
                          onChange={handlePetInputChange}
                          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="e.g., 65 lbs"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-3 mt-6">
                    <button
                      onClick={handleAddPet}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      Add Pet
                    </button>
                    <button
                      onClick={() => setShowAddPetForm(false)}
                      className="flex-1 bg-gray-600 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}


            {/* Profile Tab */}
            {activeTab === 'profile' && activePet && (
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/20 p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{activePet.avatar}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{activePet.name}'s Profile</h3>
                      <p className="text-gray-600 capitalize">{activePet.breed} {activePet.type}</p>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    {!isEditing ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                      >
                        <FaEdit className="w-4 h-4" />
                        <span>Edit Profile</span>
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={handleSave}
                          className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                        >
                          <FaSave className="w-4 h-4" />
                          <span>Save Changes</span>
                        </button>
                        <button
                          onClick={handleCancel}
                          className="flex items-center space-x-2 bg-gray-600 text-white px-6 py-3 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                        >
                          <FaTimes className="w-4 h-4" />
                          <span>Cancel</span>
                        </button>
                      </>
                    )}
                    {pets.length > 1 && (
                      <button
                        onClick={() => handleRemovePet(activePet.id)}
                        className="flex items-center space-x-2 bg-red-600 text-white px-4 py-3 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                      >
                        <FaTrash className="w-4 h-4" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Owner Information */}

                   <div className="space-y-6">
                    <h4 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                      Owner Information
                    </h4>
                    
                    <div className="space-y-4">
                      {[
                        { label: 'Full Name', value: formData.fullName, key: 'fullName', icon: FaUser },
                        { label: 'Email Address', value: formData.email, key: 'email', icon: FaEnvelope },
                        { label: 'Phone Number', value: formData.phone, key: 'phone', icon: FaPhone },
                        { label: 'Address', value: formData.address, key: 'address', icon: FaMapMarkerAlt },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-sm font-medium text-gray-700 mb-2">{field.label}</label>
                          {isEditing ? (
                            field.key === 'address' ? (
                              <textarea
                                name={field.key}
                                value={field.value}
                                onChange={handleInputChange}
                                rows="3"
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                              />
                            ) : (
                              <input
                                type={field.key === 'email' ? 'email' : 'text'}
                                name={field.key}
                                value={field.value}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              />
                            )
                          ) : (
                            <div className="flex items-start space-x-3 bg-gray-50 rounded-2xl px-4 py-3">
                              <field.icon className="w-5 h-5 text-purple-500 mt-1" />
                              <span className="text-gray-900">{field.value || 'Not set'}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Pet Information */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                      Pet Information
                    </h4>
                    
                    <div className="space-y-4">
                      {[
                        { label: 'Name', value: activePet.name, key: 'name' },
                        { label: 'Type', value: activePet.type, key: 'type' },
                        { label: 'Breed', value: activePet.breed, key: 'breed' },
                        { label: 'Age', value: activePet.age, key: 'age' },
                        { label: 'Weight', value: activePet.weight, key: 'weight' },
                        { label: 'Gender', value: activePet.gender, key: 'gender' },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-sm font-medium text-gray-700 mb-2">{field.label}</label>
                          {isEditing ? (
                            <input
                              type="text"
                              name={field.key}
                              value={field.value}
                              onChange={(e) => {
                                const updatedPets = [...pets];
                                updatedPets[activePetIndex] = {
                                  ...updatedPets[activePetIndex],
                                  [field.key]: e.target.value
                                };
                                setPets(updatedPets);
                              }}
                              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            />
                          ) : (
                            <div className="flex items-center space-x-3 bg-gray-50 rounded-2xl px-4 py-3">
                              <FaPaw className="w-5 h-5 text-purple-500" />
                              <span className="text-gray-900 capitalize">{field.value || 'Not set'}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Medical History */}
                    <div>
                      <h5 className="text-md font-semibold text-gray-900 mb-3">Medical History</h5>
                      <div className="flex flex-wrap gap-2">
                        {activePet.medicalHistory.map((item, index) => (
                          <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                 
                  </div>

                  {/* Owner Information */}
                  {/* <div className="space-y-6">
                    <h4 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                      Owner Information
                    </h4>
                    
                    <div className="space-y-4">
                      {[
                        { label: 'Full Name', value: formData.fullName, key: 'fullName', icon: FaUser },
                        { label: 'Email Address', value: formData.email, key: 'email', icon: FaEnvelope },
                        { label: 'Phone Number', value: formData.phone, key: 'phone', icon: FaPhone },
                        { label: 'Address', value: formData.address, key: 'address', icon: FaMapMarkerAlt },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-sm font-medium text-gray-700 mb-2">{field.label}</label>
                          {isEditing ? (
                            field.key === 'address' ? (
                              <textarea
                                name={field.key}
                                value={field.value}
                                onChange={handleInputChange}
                                rows="3"
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                              />
                            ) : (
                              <input
                                type={field.key === 'email' ? 'email' : 'text'}
                                name={field.key}
                                value={field.value}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              />
                            )
                          ) : (
                            <div className="flex items-start space-x-3 bg-gray-50 rounded-2xl px-4 py-3">
                              <field.icon className="w-5 h-5 text-purple-500 mt-1" />
                              <span className="text-gray-900">{field.value || 'Not set'}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div> */}
                </div>
              </div>
            )}

            {/* Appointments Tab */}
            {/* {activeTab === 'appointments' && activePet && (
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/20 p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold text-gray-900">{activePet.name}'s Appointments</h3>
                  <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                    Book New Appointment
                  </button>
                </div>
                <div className="space-y-4">
                  {activePetAppointments.length > 0 ? (
                    activePetAppointments.map((appointment) => (
                      <div key={appointment.id} className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100 hover:shadow-lg transition-all duration-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center">
                              <FaCalendarAlt className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{appointment.type}</h4>
                              <p className="text-gray-600 text-sm">{appointment.vet}</p>
                              <p className="text-gray-500 text-xs">{appointment.date} at {appointment.time}</p>
                            </div>
                          </div>
                          <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                            appointment.status === 'Completed' ? 'bg-green-100 text-green-800' :
                            appointment.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {appointment.status}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <FaCalendarAlt className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h4 className="text-xl font-semibold text-gray-600 mb-2">No Appointments</h4>
                      <p className="text-gray-500">No appointments scheduled for {activePet.name}</p>
                    </div>
                  )}
                </div>
              </div>
            )} */}

            {/* Health Records Tab */}
            {/* {activeTab === 'health' && activePet && (
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/20 p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">{activePet.name}'s Health Records</h3>
                <div className="space-y-4">
                  {activePetHealthRecords.length > 0 ? (
                    activePetHealthRecords.map((record) => (
                      <div key={record.id} className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-100 hover:shadow-lg transition-all duration-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center">
                              <FaHeartbeat className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{record.type}</h4>
                              <p className="text-gray-600 text-sm">{record.details}</p>
                              <p className="text-gray-500 text-xs">{record.date}</p>
                            </div>
                          </div>
                          <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                            record.result === 'Excellent Health' ? 'bg-green-100 text-green-800' :
                            record.result === 'Completed' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {record.result}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <FaHeartbeat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h4 className="text-xl font-semibold text-gray-600 mb-2">No Health Records</h4>
                      <p className="text-gray-500">No health records found for {activePet.name}</p>
                    </div>
                  )}
                </div>
              </div>
            )} */}

            {/* Settings Tab */}
            {/* {activeTab === 'settings' && (
              <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/20 p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">Account Settings</h3>
                <div className="space-y-6">
                  {[
                    { title: 'Notification Preferences', description: 'Manage how you receive notifications', icon: FaEnvelope },
                    { title: 'Privacy Settings', description: 'Control your privacy and data sharing', icon: FaShieldAlt },
                    { title: 'AI Assistant Preferences', description: 'Customize your AI veterinary assistant', icon: FaRobot },
                    { title: 'Billing Information', description: 'Manage your subscription and payments', icon: FaStethoscope }
                  ].map((setting, index) => (
                    <div key={index} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-200">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center">
                          <setting.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{setting.title}</h4>
                          <p className="text-gray-600 text-sm">{setting.description}</p>
                        </div>
                      </div>
                      <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200">
                        Manage
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )} */}

          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumProfilePage;


































































// import { useContext, useState } from 'react';
// import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaRobot, FaCalendarAlt, FaEdit, FaSave, FaTimes, FaCamera, FaShieldAlt, FaHeartbeat, FaStethoscope, FaPlus, FaTrash, FaPaw, FaIdCard, FaBirthdayCake, FaVenusMars } from 'react-icons/fa';
// import { AuthContext } from '../Authintication/AuthProvider';

// const PremiumProfilePage = () => {
//   const { user } = useContext(AuthContext);
//   const [isEditing, setIsEditing] = useState(false);
//   const [activeTab, setActiveTab] = useState('profile');
//   const [activePetIndex, setActivePetIndex] = useState(0);
//   const [showAddPetForm, setShowAddPetForm] = useState(false);
  
//   const [formData, setFormData] = useState({
//     fullName: user?.fullName || 'John Doe',
//     email: user?.email || 'john.doe@example.com',
//     phone: user?.phone || '+1 (555) 123-4567',
//     address: user?.address || '123 Main Street, New York, NY 10001',
//     dateOfBirth: user?.dateOfBirth || '1990-05-15',
//     gender: user?.gender || 'male',
//     emergencyContact: user?.emergencyContact || '+1 (555) 987-6543'
//   });

//   const [pets, setPets] = useState(user?.pets || [
//     {
//       id: 1,
//       name: 'Buddy',
//       type: 'dog',
//       breed: 'Golden Retriever',
//       age: '3 years',
//       weight: '65 lbs',
//       gender: 'Male',
//       avatar: '🐕',
//       medicalHistory: ['Vaccinated', 'Neutered'],
//       lastCheckup: '2024-01-10'
//     },
//     {
//       id: 2,
//       name: 'Whiskers',
//       type: 'cat',
//       breed: 'Siamese',
//       age: '2 years',
//       weight: '8 lbs',
//       gender: 'Female',
//       avatar: '🐈',
//       medicalHistory: ['Vaccinated', 'Spayed'],
//       lastCheckup: '2024-01-05'
//     }
//   ]);

//   // ... rest of your existing state and functions remain the same

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSave = () => {
//     console.log('Saving profile:', formData);
//     setIsEditing(false);
//     // Update user context with new data
//   };

//   const handleCancel = () => {
//     setFormData({
//       fullName: user?.fullName || 'John Doe',
//       email: user?.email || 'john.doe@example.com',
//       phone: user?.phone || '+1 (555) 123-4567',
//       address: user?.address || '123 Main Street, New York, NY 10001',
//       dateOfBirth: user?.dateOfBirth || '1990-05-15',
//       gender: user?.gender || 'male',
//       emergencyContact: user?.emergencyContact || '+1 (555) 987-6543'
//     });
//     setIsEditing(false);
//   };

//   const getUserInitials = () => {
//     if (user?.fullName) {
//       return user.fullName
//         .split(' ')
//         .map(name => name[0])
//         .join('')
//         .toUpperCase()
//         .slice(0, 2);
//     }
//     return user?.email[0]?.toUpperCase() || 'U';
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-8">
//       <div className="container mx-auto px-4 max-w-7xl">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//             Your <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Profile</span>
//           </h1>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//             Manage your account and track your pets' health journeys
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//           {/* Sidebar - Keep your existing sidebar code */}
//           {/* ... */}

//           {/* Main Content */}
//           <div className="lg:col-span-3">
//             {/* Profile Tab - UPDATED DESIGN */}
//             {activeTab === 'profile' && (
//               <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-white/20 overflow-hidden">
//                 {/* Profile Header */}
//                 <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8">
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center space-x-6">
//                       <div className="relative">
//                         <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl border-4 border-white/30 shadow-2xl">
//                           {getUserInitials()}
//                         </div>
//                         <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform border border-purple-200">
//                           <FaCamera className="w-4 h-4 text-purple-600" />
//                         </button>
//                       </div>
//                       <div>
//                         <h2 className="text-3xl font-bold text-white mb-2">{formData.fullName}</h2>
//                         <p className="text-purple-100 text-lg">{formData.email}</p>
//                         <div className="flex items-center space-x-2 mt-2">
//                           <FaShieldAlt className="w-4 h-4 text-green-300" />
//                           <span className="text-green-300 text-sm font-medium">Verified Account</span>
//                         </div>
//                       </div>
//                     </div>
//                     {!isEditing ? (
//                       <button
//                         onClick={() => setIsEditing(true)}
//                         className="flex items-center space-x-3 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-2xl font-semibold hover:bg-white/30 transition-all duration-200 border border-white/30 hover:scale-105"
//                       >
//                         <FaEdit className="w-4 h-4" />
//                         <span>Edit Profile</span>
//                       </button>
//                     ) : (
//                       <div className="flex space-x-3">
//                         <button
//                           onClick={handleSave}
//                           className="flex items-center space-x-3 bg-green-500 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-green-600 transition-all duration-200 hover:scale-105"
//                         >
//                           <FaSave className="w-4 h-4" />
//                           <span>Save Changes</span>
//                         </button>
//                         <button
//                           onClick={handleCancel}
//                           className="flex items-center space-x-3 bg-white/20 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-white/30 transition-all duration-200 hover:scale-105"
//                         >
//                           <FaTimes className="w-4 h-4" />
//                           <span>Cancel</span>
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* Profile Content */}
//                 <div className="p-8">
//                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                     {/* Personal Information */}
//                     <div className="space-y-6">
//                       <div className="flex items-center space-x-3 mb-6">
//                         <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
//                           <FaUser className="w-6 h-6 text-purple-600" />
//                         </div>
//                         <div>
//                           <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
//                           <p className="text-gray-600">Your basic profile details</p>
//                         </div>
//                       </div>

//                       <div className="space-y-6">
//                         {[
//                           { label: 'Full Name', value: formData.fullName, key: 'fullName', icon: FaUser },
//                           { label: 'Email Address', value: formData.email, key: 'email', icon: FaEnvelope },
//                           { label: 'Phone Number', value: formData.phone, key: 'phone', icon: FaPhone },
//                           { label: 'Date of Birth', value: formData.dateOfBirth, key: 'dateOfBirth', icon: FaBirthdayCake, type: 'date' },
//                           { label: 'Gender', value: formData.gender, key: 'gender', icon: FaVenusMars, type: 'select' },
//                         ].map((field) => (
//                           <div key={field.key} className="group">
//                             <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
//                               {field.label}
//                             </label>
//                             {isEditing ? (
//                               field.type === 'select' ? (
//                                 <select
//                                   name={field.key}
//                                   value={formData[field.key]}
//                                   onChange={handleInputChange}
//                                   className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
//                                 >
//                                   <option value="male">Male</option>
//                                   <option value="female">Female</option>
//                                   <option value="other">Other</option>
//                                   <option value="prefer-not-to-say">Prefer not to say</option>
//                                 </select>
//                               ) : (
//                                 <input
//                                   type={field.type || 'text'}
//                                   name={field.key}
//                                   value={formData[field.key]}
//                                   onChange={handleInputChange}
//                                   className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
//                                 />
//                               )
//                             ) : (
//                               <div className="flex items-center space-x-4 bg-gradient-to-r from-gray-50 to-purple-50 rounded-2xl px-4 py-4 border-2 border-transparent group-hover:border-purple-200 transition-all duration-200">
//                                 <field.icon className="w-5 h-5 text-purple-500" />
//                                 <span className="text-gray-900 font-medium">{field.value}</span>
//                               </div>
//                             )}
//                           </div>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Contact & Security */}
//                     <div className="space-y-6">
//                       <div className="flex items-center space-x-3 mb-6">
//                         <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
//                           <FaIdCard className="w-6 h-6 text-blue-600" />
//                         </div>
//                         <div>
//                           <h3 className="text-xl font-bold text-gray-900">Contact & Security</h3>
//                           <p className="text-gray-600">Your contact and emergency information</p>
//                         </div>
//                       </div>

//                       <div className="space-y-6">
//                         {[
//                           { label: 'Address', value: formData.address, key: 'address', icon: FaMapMarkerAlt, type: 'textarea' },
//                           { label: 'Emergency Contact', value: formData.emergencyContact, key: 'emergencyContact', icon: FaPhone },
//                         ].map((field) => (
//                           <div key={field.key} className="group">
//                             <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
//                               {field.label}
//                             </label>
//                             {isEditing ? (
//                               field.type === 'textarea' ? (
//                                 <textarea
//                                   name={field.key}
//                                   value={formData[field.key]}
//                                   onChange={handleInputChange}
//                                   rows="3"
//                                   className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 resize-none"
//                                 />
//                               ) : (
//                                 <input
//                                   type="text"
//                                   name={field.key}
//                                   value={formData[field.key]}
//                                   onChange={handleInputChange}
//                                   className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
//                                 />
//                               )
//                             ) : (
//                               <div className="flex items-start space-x-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl px-4 py-4 border-2 border-transparent group-hover:border-blue-200 transition-all duration-200">
//                                 <field.icon className="w-5 h-5 text-blue-500 mt-1" />
//                                 <span className="text-gray-900 font-medium">{field.value}</span>
//                               </div>
//                             )}
//                           </div>
//                         ))}

//                         {/* Account Status */}
//                         <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
//                           <div className="flex items-center space-x-4">
//                             <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center">
//                               <FaShieldAlt className="w-6 h-6 text-white" />
//                             </div>
//                             <div>
//                               <h4 className="font-semibold text-gray-900">Account Status</h4>
//                               <p className="text-green-600 text-sm">Verified & Active</p>
//                             </div>
//                           </div>
//                           <div className="grid grid-cols-2 gap-4 mt-4">
//                             <div className="text-center">
//                               <div className="text-2xl font-bold text-gray-900">{pets.length}</div>
//                               <div className="text-xs text-gray-600">Registered Pets</div>
//                             </div>
//                             <div className="text-center">
//                               <div className="text-2xl font-bold text-gray-900">2</div>
//                               <div className="text-xs text-gray-600">Active Plans</div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Quick Actions */}
//                   {!isEditing && (
//                     <div className="mt-12 pt-8 border-t border-gray-200">
//                       <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                         {[
//                           { label: 'Add New Pet', description: 'Register a new pet', icon: FaPlus, color: 'purple' },
//                           { label: 'Book Appointment', description: 'Schedule vet visit', icon: FaCalendarAlt, color: 'blue' },
//                           { label: 'AI Health Scan', description: 'Check pet health', icon: FaRobot, color: 'green' },
//                         ].map((action, index) => (
//                           <button
//                             key={index}
//                             className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-left hover:border-purple-300 hover:shadow-lg transition-all duration-200 group"
//                           >
//                             <div className={`w-12 h-12 bg-${action.color}-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
//                               <action.icon className={`w-6 h-6 text-${action.color}-600`} />
//                             </div>
//                             <h4 className="font-semibold text-gray-900 mb-2">{action.label}</h4>
//                             <p className="text-gray-600 text-sm">{action.description}</p>
//                           </button>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Other tabs (Appointments, Health, Settings) remain the same */}
//             {/* ... */}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PremiumProfilePage;