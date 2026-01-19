import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FaMapMarkerAlt, FaPhone, FaClock, FaStar, FaCar, FaWalking, FaBicycle, FaSearch, FaFilter, FaDirections, FaCalendarAlt, FaUserMd, FaHospital, FaShieldAlt, FaAmbulance, FaPaw, FaCrosshairs, FaExpand, FaLayerGroup } from 'react-icons/fa';

// Fix for default Leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom icon for veterinary clinics
const vetIcon = L.divIcon({
  html: `<div class="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 14v4h-2v-4h2zM7 14v4H5v-4h2zm12-8h-2V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v2H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM9 4h6v2H9V4zm10 14H5V8h14v10zm-4-8h-2v-2h-2v2H9v2h2v2h2v-2h2v-2z"/>
          </svg>
        </div>`,
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

const NearbyVetClinics = () => {
  const [clinics, setClinics] = useState([]);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [userLocation, setUserLocation] = useState([37.7749, -122.4194]); // Default to San Francisco
  const [searchRadius, setSearchRadius] = useState(10); // in km
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEmergency, setFilterEmergency] = useState(false);
  const [filter24hrs, setFilter24hrs] = useState(false);
  const [transportMode, setTransportMode] = useState('driving');
  const [mapCenter, setMapCenter] = useState([37.7749, -122.4194]);
  const [mapZoom, setMapZoom] = useState(13);
  const [isLoading, setIsLoading] = useState(true);
  const [showDirections, setShowDirections] = useState(false);
  const [directions, setDirections] = useState(null);

  // Dummy veterinary clinic data
  const dummyClinics = [
    {
      id: 1,
      name: "Paws & Claws Veterinary Hospital",
      address: "1234 Pet Care Avenue, San Francisco, CA 94107",
      coordinates: [37.7749, -122.4194],
      phone: "(555) 123-4567",
      hours: "Mon-Fri: 8:00 AM - 8:00 PM, Sat-Sun: 9:00 AM - 6:00 PM",
      emergency: true,
      emergencyPhone: "(555) 911-PETS",
      open24hrs: true,
      rating: 4.9,
      reviews: 234,
      services: ["Emergency Care", "Surgery", "Dentistry", "Radiology", "Grooming"],
      distance: 0.5,
      travelTime: { driving: "5 min", walking: "15 min", cycling: "8 min" },
      images: ["https://images.unsplash.com/photo-1579168765467-3b235f938439"],
      features: ["Free Parking", "WiFi", "Pet Friendly Waiting Area", "Pharmacy"],
      vets: ["Dr. Sarah Johnson", "Dr. Michael Chen", "Dr. Emily Davis"]
    },
    {
      id: 2,
      name: "Urban Pet Medical Center",
      address: "567 Market Street, San Francisco, CA 94105",
      coordinates: [37.7897, -122.4015],
      phone: "(555) 234-5678",
      hours: "Mon-Fri: 7:30 AM - 9:00 PM, Sat: 8:00 AM - 5:00 PM",
      emergency: true,
      emergencyPhone: "(555) 234-EMER",
      open24hrs: false,
      rating: 4.7,
      reviews: 189,
      services: ["Wellness Exams", "Vaccinations", "Dental Care", "Laboratory"],
      distance: 1.2,
      travelTime: { driving: "8 min", walking: "25 min", cycling: "12 min" },
      images: ["https://images.unsplash.com/photo-1583337130417-3346a1be7dee"],
      features: ["Valet Parking", "Online Appointments", "Pet Boarding"],
      vets: ["Dr. Robert Wilson", "Dr. Jennifer Lee"]
    },
    {
      id: 3,
      name: "Golden Gate Animal Clinic",
      address: "8910 Bay Street, San Francisco, CA 94123",
      coordinates: [37.8024, -122.4359],
      phone: "(555) 345-6789",
      hours: "Mon-Fri: 9:00 AM - 6:00 PM, Sat: 10:00 AM - 4:00 PM",
      emergency: false,
      emergencyPhone: null,
      open24hrs: false,
      rating: 4.5,
      reviews: 156,
      services: ["Preventive Care", "Nutrition Counseling", "Behavioral Therapy"],
      distance: 2.5,
      travelTime: { driving: "12 min", walking: "45 min", cycling: "20 min" },
      images: ["https://images.unsplash.com/photo-1543466835-00a7907e9de1"],
      features: ["Outdoor Play Area", "Holistic Medicine", "Pet Training"],
      vets: ["Dr. Thomas Brown", "Dr. Maria Garcia"]
    },
    {
      id: 4,
      name: "Emergency Veterinary Specialists",
      address: "2345 Mission Street, San Francisco, CA 94110",
      coordinates: [37.7589, -122.4189],
      phone: "(555) 456-7890",
      hours: "24/7 Emergency Services",
      emergency: true,
      emergencyPhone: "(555) 911-4PET",
      open24hrs: true,
      rating: 4.8,
      reviews: 312,
      services: ["Critical Care", "Surgery", "ICU", "Specialist Consultations"],
      distance: 3.1,
      travelTime: { driving: "15 min", walking: "55 min", cycling: "25 min" },
      images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64"],
      features: ["Helipad", "Advanced Diagnostics", "Specialist Teams"],
      vets: ["Dr. James Miller", "Dr. Patricia White", "Dr. David Taylor"]
    },
    {
      id: 5,
      name: "Cat & Dog Wellness Center",
      address: "6789 Union Street, San Francisco, CA 94133",
      coordinates: [37.7999, -122.4084],
      phone: "(555) 567-8901",
      hours: "Mon-Fri: 8:00 AM - 7:00 PM, Sat-Sun: 9:00 AM - 5:00 PM",
      emergency: false,
      emergencyPhone: null,
      open24hrs: false,
      rating: 4.6,
      reviews: 143,
      services: ["Annual Checkups", "Vaccinations", "Microchipping", "Spay/Neuter"],
      distance: 1.8,
      travelTime: { driving: "10 min", walking: "35 min", cycling: "15 min" },
      images: ["https://images.unsplash.com/photo-1589883661923-6476cb0ae9f2"],
      features: ["Cat-Only Hours", "Fear-Free Certified", "Online Portal"],
      vets: ["Dr. Lisa Anderson", "Dr. Kevin Martinez"]
    },
    {
      id: 6,
      name: "Marina Pet Hospital",
      address: "1011 Beach Street, San Francisco, CA 94109",
      coordinates: [37.8060, -122.4173],
      phone: "(555) 678-9012",
      hours: "Mon-Fri: 8:30 AM - 6:30 PM, Sat: 9:00 AM - 3:00 PM",
      emergency: true,
      emergencyPhone: "(555) 678-9111",
      open24hrs: false,
      rating: 4.4,
      reviews: 98,
      services: ["General Practice", "Dentistry", "Surgery", "Pharmacy"],
      distance: 2.2,
      travelTime: { driving: "11 min", walking: "40 min", cycling: "18 min" },
      images: ["https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8"],
      features: ["Waterfront Location", "Pet Taxi Service", "Mobile Vet"],
      vets: ["Dr. Susan Clark", "Dr. Richard Lewis"]
    },
    {
      id: 7,
      name: "Pacific Heights Animal Clinic",
      address: "1213 California Street, San Francisco, CA 94108",
      coordinates: [37.7912, -122.4109],
      phone: "(555) 789-0123",
      hours: "Mon-Fri: 7:00 AM - 8:00 PM, Sat: 8:00 AM - 4:00 PM",
      emergency: false,
      emergencyPhone: null,
      open24hrs: false,
      rating: 4.9,
      reviews: 267,
      services: ["Comprehensive Care", "Alternative Medicine", "Rehabilitation"],
      distance: 1.5,
      travelTime: { driving: "9 min", walking: "30 min", cycling: "14 min" },
      images: ["https://images.unsplash.com/photo-1570125909232-eb263c188f7e"],
      features: ["Luxury Facilities", "Concierge Service", "Pet Spa"],
      vets: ["Dr. Amanda Scott", "Dr. Brian King", "Dr. Olivia Green"]
    },
    {
      id: 8,
      name: "Mission District Vet Care",
      address: "1415 Valencia Street, San Francisco, CA 94110",
      coordinates: [37.7513, -122.4207],
      phone: "(555) 890-1234",
      hours: "Mon-Fri: 9:00 AM - 7:00 PM, Sat-Sun: 10:00 AM - 4:00 PM",
      emergency: true,
      emergencyPhone: "(555) 890-EMRG",
      open24hrs: false,
      rating: 4.3,
      reviews: 87,
      services: ["Low-Cost Services", "Community Outreach", "Mobile Clinic"],
      distance: 3.5,
      travelTime: { driving: "18 min", walking: "65 min", cycling: "30 min" },
      images: ["https://images.unsplash.com/photo-1589652717521-10c0d092dea9"],
      features: ["Sliding Scale Fees", "Bilingual Staff", "Walk-ins Welcome"],
      vets: ["Dr. Carlos Rodriguez", "Dr. Sophia Hernandez"]
    }
  ];

  useEffect(() => {
    // Simulate loading clinics
    setIsLoading(true);
    setTimeout(() => {
      setClinics(dummyClinics);
      setIsLoading(false);
    }, 1000);

    // Try to get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation([latitude, longitude]);
          setMapCenter([latitude, longitude]);
          setMapZoom(14);
        },
        (error) => {
          console.log("Error getting location:", error);
        }
      );
    }
  }, []);

  const filteredClinics = clinics.filter(clinic => {
    if (searchTerm && !clinic.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !clinic.address.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (filterEmergency && !clinic.emergency) return false;
    if (filter24hrs && !clinic.open24hrs) return false;
    if (clinic.distance > searchRadius) return false;
    return true;
  });

  const handleClinicSelect = (clinic) => {
    setSelectedClinic(clinic);
    setMapCenter(clinic.coordinates);
    setMapZoom(16);
  };

  const handleGetDirections = (clinic) => {
    setShowDirections(true);
    setSelectedClinic(clinic);
    // In a real app, you would use a routing service like Mapbox or Google Maps
    const mockDirections = {
      distance: clinic.distance,
      time: clinic.travelTime[transportMode],
      steps: [
        `Head ${clinic.distance < 1 ? 'north' : 'south'} on Main St`,
        `Turn ${clinic.distance < 2 ? 'left' : 'right'} onto ${clinic.address.split(',')[1]}`,
        `Destination will be on your ${clinic.distance < 1.5 ? 'right' : 'left'}`
      ]
    };
    setDirections(mockDirections);
  };

  const RecenterMap = ({ center }) => {
    const map = useMap();
    useEffect(() => {
      map.setView(center, mapZoom);
    }, [center, map, mapZoom]);
    return null;
  };

  const getTravelTimeColor = (time) => {
    if (time.includes('5') || time.includes('8') || time.includes('9')) return 'text-green-600';
    if (time.includes('10') || time.includes('11') || time.includes('12')) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen mt-15 bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-9xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <FaMapMarkerAlt className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Nearby <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Veterinary</span> Clinics
              </h1>
              <p className="text-lg text-gray-600 mt-2">Find the best veterinary care near you</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-purple-600">{clinics.length}</div>
              <div className="text-sm text-gray-600">Clinics Nearby</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-red-600">
                {clinics.filter(c => c.emergency).length}
              </div>
              <div className="text-sm text-gray-600">Emergency Clinics</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-blue-600">
                {clinics.filter(c => c.open24hrs).length}
              </div>
              <div className="text-sm text-gray-600">24/7 Open</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-green-600">4.7</div>
              <div className="text-sm text-gray-600">Avg Rating</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Search & Filters */}
          <div className="lg:col-span-1">
            {/* Search Bar */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Search Clinics</h3>
                <button
                  onClick={() => setMapCenter(userLocation)}
                  className="p-2 bg-purple-100 text-purple-600 rounded-xl hover:bg-purple-200 transition-colors"
                  title="Center on my location"
                >
                  <FaCrosshairs className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="relative">
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name or address..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Search Radius */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search Radius: {searchRadius} km
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={searchRadius}
                    onChange={(e) => setSearchRadius(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1 km</span>
                    <span>25 km</span>
                    <span>50 km</span>
                  </div>
                </div>

                {/* Quick Filters */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">Quick Filters</h4>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={filterEmergency}
                        onChange={(e) => setFilterEmergency(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                        filterEmergency ? 'bg-purple-600 border-purple-600' : 'border-gray-300'
                      }`}>
                        {filterEmergency && <FaCheck className="w-4 h-4 text-white" />}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaAmbulance className="w-4 h-4 text-red-500" />
                      <span className="text-gray-700">Emergency Services</span>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={filter24hrs}
                        onChange={(e) => setFilter24hrs(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                        filter24hrs ? 'bg-purple-600 border-purple-600' : 'border-gray-300'
                      }`}>
                        {filter24hrs && <FaCheck className="w-4 h-4 text-white" />}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaClock className="w-4 h-4 text-blue-500" />
                      <span className="text-gray-700">24/7 Open</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Transport Mode */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Transport Mode</h3>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setTransportMode('driving')}
                  className={`p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 ${
                    transportMode === 'driving'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FaCar className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">Drive</span>
                </button>
                <button
                  onClick={() => setTransportMode('walking')}
                  className={`p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 ${
                    transportMode === 'walking'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FaWalking className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">Walk</span>
                </button>
                <button
                  onClick={() => setTransportMode('cycling')}
                  className={`p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 ${
                    transportMode === 'cycling'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FaBicycle className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">Bike</span>
                </button>
              </div>
            </div>

            {/* Selected Clinic Details */}
            {selectedClinic && (
              <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">Selected Clinic</h3>
                  <button
                    onClick={() => handleGetDirections(selectedClinic)}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
                  >
                    <FaDirections className="w-4 h-4" />
                    <span>Directions</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg mb-2">{selectedClinic.name}</h4>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                      <FaMapMarkerAlt className="w-4 h-4" />
                      <span>{selectedClinic.address}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <FaPhone className="w-4 h-4" />
                      <span>{selectedClinic.phone}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(selectedClinic.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">({selectedClinic.reviews})</span>
                    </div>
                    <div className={`text-lg font-bold ${getTravelTimeColor(selectedClinic.travelTime[transportMode])}`}>
                      {selectedClinic.travelTime[transportMode]}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <h5 className="font-medium text-gray-900 mb-2">Available Services</h5>
                    <div className="flex flex-wrap gap-2">
                      {selectedClinic.services.slice(0, 3).map((service, index) => (
                        <span key={index} className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded-lg">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Map & Clinic List */}
          <div className="lg:col-span-2">
            {/* Map Container */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8 h-[500px]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Interactive Map</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{filteredClinics.length} clinics shown</span>
                  <button className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200">
                    <FaLayerGroup className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {isLoading ? (
                <div className="w-full h-[400px] bg-gray-100 rounded-2xl flex items-center justify-center animate-pulse">
                  <div className="text-center">
                    <FaMapMarkerAlt className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">Loading map...</p>
                  </div>
                </div>
              ) : (
                <div className="w-full h-[400px] rounded-2xl overflow-hidden relative">
                  <MapContainer
                    center={mapCenter}
                    zoom={mapZoom}
                    className="w-full h-full rounded-2xl"
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    
                    {/* User Location Marker */}
                    <Marker position={userLocation} icon={vetIcon}>
                      <Popup>
                        <div className="p-2">
                          <p className="font-semibold text-gray-900">Your Location</p>
                        </div>
                      </Popup>
                    </Marker>
                    
                    {/* Clinic Markers */}
                    {filteredClinics.map((clinic) => (
                      <Marker
                        key={clinic.id}
                        position={clinic.coordinates}
                        icon={vetIcon}
                        eventHandlers={{
                          click: () => handleClinicSelect(clinic),
                        }}
                      >
                        <Popup>
                          <div className="p-4 min-w-[250px]">
                            <h4 className="font-bold text-gray-900 mb-2">{clinic.name}</h4>
                            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                              <FaMapMarkerAlt className="w-3 h-3" />
                              <span className="truncate">{clinic.address}</span>
                            </div>
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center space-x-2">
                                <div className="flex items-center">
                                  {[...Array(5)].map((_, i) => (
                                    <FaStar
                                      key={i}
                                      className={`w-3 h-3 ${i < Math.floor(clinic.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-gray-600">({clinic.reviews})</span>
                              </div>
                              <span className={`text-sm font-bold ${getTravelTimeColor(clinic.travelTime[transportMode])}`}>
                                {clinic.travelTime[transportMode]}
                              </span>
                            </div>
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleClinicSelect(clinic)}
                                className="flex-1 px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700"
                              >
                                View Details
                              </button>
                              <button
                                onClick={() => handleGetDirections(clinic)}
                                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200"
                              >
                                Directions
                              </button>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                    
                    <RecenterMap center={mapCenter} />
                  </MapContainer>
                </div>
              )}
            </div>

            {/* Clinic List */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-gray-900">
                  Nearby Veterinary Clinics ({filteredClinics.length})
                </h3>
                <div className="flex items-center space-x-2">
                  <FaFilter className="text-gray-400" />
                  <span className="text-sm text-gray-600">Sorted by distance</span>
                </div>
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((skeleton) => (
                    <div key={skeleton} className="bg-gray-100 rounded-2xl p-6 animate-pulse">
                      <div className="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : filteredClinics.length > 0 ? (
                <div className="space-y-4">
                  {filteredClinics.map((clinic) => (
                    <div
                      key={clinic.id}
                      className={`bg-gradient-to-r from-white to-gray-50 rounded-2xl p-6 border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ${
                        selectedClinic?.id === clinic.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-transparent hover:border-purple-200'
                      }`}
                      onClick={() => handleClinicSelect(clinic)}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-bold text-gray-900 text-lg mb-1">{clinic.name}</h4>
                              <div className="flex items-center space-x-4 text-sm text-gray-600">
                                <span className="flex items-center">
                                  <FaMapMarkerAlt className="w-3 h-3 mr-1" />
                                  {clinic.distance} km
                                </span>
                                <span className="flex items-center">
                                  <FaUserMd className="w-3 h-3 mr-1" />
                                  {clinic.vets.length} vets
                                </span>
                                {clinic.emergency && (
                                  <span className="flex items-center text-red-600">
                                    <FaAmbulance className="w-3 h-3 mr-1" />
                                    Emergency
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <FaStar
                                    key={i}
                                    className={`w-4 h-4 ${i < Math.floor(clinic.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-600">({clinic.reviews})</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                              <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                                <FaPhone className="w-4 h-4" />
                                <span>{clinic.phone}</span>
                              </div>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <FaClock className="w-4 h-4" />
                                <span className="truncate">{clinic.hours}</span>
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-700 mb-2">Travel Time:</div>
                              <div className="flex space-x-3">
                                <span className={`px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium ${getTravelTimeColor(clinic.travelTime.driving)}`}>
                                  <FaCar className="inline w-3 h-3 mr-1" />
                                  {clinic.travelTime.driving}
                                </span>
                                <span className={`px-3 py-1 rounded-lg bg-green-50 text-green-700 text-sm font-medium ${getTravelTimeColor(clinic.travelTime.walking)}`}>
                                  <FaWalking className="inline w-3 h-3 mr-1" />
                                  {clinic.travelTime.walking}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {clinic.services.slice(0, 4).map((service, index) => (
                              <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-lg">
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col space-y-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleGetDirections(clinic);
                            }}
                            className="flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
                          >
                            <FaDirections className="w-4 h-4" />
                            <span>Directions</span>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(`tel:${clinic.phone}`);
                            }}
                            className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                          >
                            <FaPhone className="w-4 h-4" />
                            <span>Call Now</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FaSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No Clinics Found</h3>
                  <p className="text-gray-500">Try adjusting your search radius or filters</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features Footer */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FaShieldAlt className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Vet Verified</h4>
                <p className="text-sm text-gray-600">All clinics are licensed and certified</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FaCalendarAlt className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Real-time Hours</h4>
                <p className="text-sm text-gray-600">Updated clinic hours and availability</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FaPaw className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Pet Services</h4>
                <p className="text-sm text-gray-600">Find specialized care for your pet</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Directions Modal */}
      {showDirections && selectedClinic && directions && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Directions to {selectedClinic.name}</h2>
                <button
                  onClick={() => setShowDirections(false)}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200"
                >
                  <FaTimes className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600">Distance</p>
                    <p className="text-2xl font-bold text-gray-900">{directions.distance} km</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600">Estimated Time</p>
                    <p className={`text-2xl font-bold ${getTravelTimeColor(directions.time)}`}>{directions.time}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-3">Route Steps</h4>
                  <div className="space-y-3">
                    {directions.steps.map((step, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {index + 1}
                        </div>
                        <p className="text-gray-700">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-semibold hover:shadow-lg transition-all duration-200">
                    <FaDirections className="inline w-5 h-5 mr-2" />
                    Open in Maps App
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        .animate-pulse {
          animation: pulse 2s ease-in-out infinite;
        }
        .leaflet-container {
          font-family: inherit;
        }
      `}</style>
    </div>
  );
};

export default NearbyVetClinics;