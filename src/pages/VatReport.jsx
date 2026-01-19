import { useState } from 'react';
import { FaFileMedical, FaChartLine, FaDownload, FaPrint, FaShare, FaFilter, FaSearch, FaCalendarAlt, FaUserMd, FaPaw, FaHeartbeat, FaWeight, FaTemperatureHigh, FaPills, FaClipboardCheck, FaBell, FaHistory, FaEye, FaEdit, FaTrash, FaSort, FaArrowUp, FaArrowDown, FaFilePdf, FaFileExcel, FaFileWord,   } from 'react-icons/fa';
import { FaCloudDownloadAlt } from "react-icons/fa";

const VatReport = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');
  const [isPrinting, setIsPrinting] = useState(false);

  // Mock Reports Data
  const reports = [
    {
      id: 1,
      petName: 'Buddy',
      reportType: 'Health Checkup',
      date: '2024-01-20',
      veterinarian: 'Dr. Sarah Johnson',
      status: 'completed',
      priority: 'normal',
      summary: 'Annual wellness exam shows excellent health',
      keyMetrics: {
        weight: '65 lbs',
        temperature: '101.2°F',
        heartRate: '85 bpm',
        bloodPressure: '120/80'
      },
      findings: 'All vitals within normal range. No abnormalities detected.',
      recommendations: 'Continue current diet and exercise routine.',
      attachments: ['blood_test.pdf', 'xray_results.pdf'],
      labResults: {
        bloodCount: 'Normal',
        cholesterol: 'Healthy',
        glucose: 'Optimal'
      }
    },
    {
      id: 2,
      petName: 'Whiskers',
      reportType: 'Dental Procedure',
      date: '2024-01-18',
      veterinarian: 'Dr. Michael Chen',
      status: 'pending',
      priority: 'high',
      summary: 'Dental cleaning with two extractions',
      keyMetrics: {
        weight: '8.2 lbs',
        temperature: '100.8°F',
        heartRate: '140 bpm',
        bloodPressure: '115/75'
      },
      findings: 'Moderate tartar buildup. Two molars extracted.',
      recommendations: 'Soft food for 48 hours. Pain medication prescribed.',
      attachments: ['dental_xray.pdf'],
      labResults: {
        bloodCount: 'Normal',
        anesthesia: 'Well tolerated',
        recovery: 'Excellent'
      }
    },
    {
      id: 3,
      petName: 'Max',
      reportType: 'Emergency Visit',
      date: '2024-01-15',
      veterinarian: 'Dr. Emily Davis',
      status: 'completed',
      priority: 'urgent',
      summary: 'Emergency treatment for allergic reaction',
      keyMetrics: {
        weight: '42 lbs',
        temperature: '103.1°F',
        heartRate: '120 bpm',
        bloodPressure: '130/85'
      },
      findings: 'Acute allergic reaction to unknown allergen.',
      recommendations: 'Administer antihistamines. Monitor for 24 hours.',
      attachments: ['allergy_test.pdf', 'emergency_report.pdf'],
      labResults: {
        allergens: 'Multiple detected',
        whiteCells: 'Elevated',
        inflammation: 'Present'
      }
    },
    {
      id: 4,
      petName: 'Luna',
      reportType: 'Surgery Follow-up',
      date: '2024-01-12',
      veterinarian: 'Dr. Robert Wilson',
      status: 'reviewed',
      priority: 'normal',
      summary: 'Post-surgery recovery assessment',
      keyMetrics: {
        weight: '55 lbs',
        temperature: '100.5°F',
        heartRate: '90 bpm',
        bloodPressure: '118/78'
      },
      findings: 'Surgical site healing well. No signs of infection.',
      recommendations: 'Continue antibiotics. Limit physical activity.',
      attachments: ['surgery_report.pdf'],
      labResults: {
        infection: 'Negative',
        healing: 'Progressing well',
        pain: 'Controlled'
      }
    },
    {
      id: 5,
      petName: 'Charlie',
      reportType: 'Vaccination',
      date: '2024-01-10',
      veterinarian: 'Dr. Sarah Johnson',
      status: 'completed',
      priority: 'normal',
      summary: 'Annual vaccination update',
      keyMetrics: {
        weight: '12 lbs',
        temperature: '101.0°F',
        heartRate: '160 bpm',
        bloodPressure: '110/70'
      },
      findings: 'All vaccinations administered successfully.',
      recommendations: 'Next booster due in 1 year.',
      attachments: ['vaccine_record.pdf'],
      labResults: {
        immunity: 'Adequate',
        reaction: 'None',
        protection: 'Full'
      }
    },
    {
      id: 6,
      petName: 'Bella',
      reportType: 'Senior Health Screening',
      date: '2024-01-05',
      veterinarian: 'Dr. Michael Chen',
      status: 'pending',
      priority: 'medium',
      summary: 'Comprehensive senior health assessment',
      keyMetrics: {
        weight: '70 lbs',
        temperature: '100.9°F',
        heartRate: '80 bpm',
        bloodPressure: '125/82'
      },
      findings: 'Early stage arthritis detected.',
      recommendations: 'Joint supplements recommended.',
      attachments: ['arthritis_xray.pdf', 'blood_panel.pdf'],
      labResults: {
        joints: 'Mild deterioration',
        mobility: 'Slightly reduced',
        pain: 'Low grade'
      }
    }
  ];

  const statusColors = {
    completed: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    reviewed: 'bg-blue-100 text-blue-800',
    urgent: 'bg-red-100 text-red-800'
  };

  const priorityColors = {
    normal: 'bg-gray-100 text-gray-800',
    medium: 'bg-orange-100 text-orange-800',
    high: 'bg-red-100 text-red-800',
    urgent: 'bg-purple-100 text-purple-800'
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const filteredReports = reports.filter(report => {
    if (activeFilter !== 'all' && report.status !== activeFilter) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return (
        report.petName.toLowerCase().includes(term) ||
        report.reportType.toLowerCase().includes(term) ||
        report.veterinarian.toLowerCase().includes(term) ||
        report.summary.toLowerCase().includes(term)
      );
    }
    return true;
  }).sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.date) - new Date(a.date);
    } else {
      return new Date(a.date) - new Date(b.date);
    }
  });

  const handlePrintReport = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 1000);
  };

  const downloadReport = (format) => {
    alert(`Downloading report in ${format} format...`);
  };

  const shareReport = () => {
    if (navigator.share) {
      navigator.share({
        title: `Veterinary Report - ${selectedReport?.petName}`,
        text: `Health report for ${selectedReport?.petName}`,
        url: window.location.href,
      });
    } else {
      alert('Share link copied to clipboard!');
    }
  };

  const getReportStats = () => {
    const total = reports.length;
    const completed = reports.filter(r => r.status === 'completed').length;
    const pending = reports.filter(r => r.status === 'pending').length;
    const urgent = reports.filter(r => r.priority === 'urgent').length;
    
    return { total, completed, pending, urgent };
  };

  const stats = getReportStats();

  return (
    <div className="min-h-screen mt-15 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Animated Background */}
      {/* <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div> */}

      <div className="relative max-w-9xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <FaFileMedical className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Veterinary <span className="bg-gradient-to-r from-purple-600 to-purple-600 bg-clip-text text-transparent">Health Reports</span>
              </h1>
              <p className="text-lg text-gray-600 mt-2">Comprehensive health records and medical history</p>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-purple-600">{stats.total}</div>
              <div className="text-sm text-gray-600">Total Reports</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-purple-600">{stats.completed}</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              <div className="text-sm text-gray-600">Pending Review</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-red-600">{stats.urgent}</div>
              <div className="text-sm text-gray-600">Urgent</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Reports List */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              {/* Search and Filter Bar */}
              <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div className="flex-1 max-w-md w-full">
                  <div className="relative">
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search reports by pet name, type, or veterinarian..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <FaSort className="text-gray-400" />
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                    </select>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => setActiveFilter('all')}
                      className={`px-4 py-2 rounded-xl font-medium ${activeFilter === 'all' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setActiveFilter('completed')}
                      className={`px-4 py-2 rounded-xl font-medium ${activeFilter === 'completed' ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                      Completed
                    </button>
                    <button
                      onClick={() => setActiveFilter('pending')}
                      className={`px-4 py-2 rounded-xl font-medium ${activeFilter === 'pending' ? 'bg-yellow-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                      Pending
                    </button>
                  </div>
                </div>
              </div>

              {/* Reports List */}
              <div className="space-y-4">
                {filteredReports.map((report) => (
                  <div
                    key={report.id}
                    onClick={() => setSelectedReport(report)}
                    className={`bg-gray-50 rounded-2xl p-6 cursor-pointer hover:bg-gray-100 transition-all duration-200 border-2 ${
                      selectedReport?.id === report.id ? 'border-emerald-500 bg-emerald-50' : 'border-transparent'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 mb-3">
                          <div className="flex items-center space-x-2">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[report.status]}`}>
                              {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColors[report.priority]}`}>
                              {report.priority.charAt(0).toUpperCase() + report.priority.slice(1)} Priority
                            </span>
                          </div>
                          <span className="text-sm text-gray-500">{formatDate(report.date)}</span>
                        </div>

                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-purple-100 rounded-xl flex items-center justify-center">
                            <FaPaw className="w-6 h-6 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-900 mb-1">{report.petName}</h3>
                            <p className="text-gray-700 mb-2">{report.reportType}</p>
                            <div className="flex items-center text-sm text-gray-600">
                              <FaUserMd className="w-4 h-4 mr-2" />
                              <span>{report.veterinarian}</span>
                            </div>
                            <p className="text-sm text-gray-600 mt-2 line-clamp-2">{report.summary}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedReport(report);
                          }}
                          className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors flex items-center space-x-2"
                        >
                          <FaEye className="w-4 h-4" />
                          <span>View</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadReport('pdf');
                          }}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                        >
                          <FaDownload className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  Showing {filteredReports.length} of {reports.length} reports
                </div>
                <div className="flex space-x-2">
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
                    Previous
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors">
                    1
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
                    2
                  </button>
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* Report Actions */}
            {selectedReport && (
              <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Report Actions</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button
                    onClick={() => downloadReport('pdf')}
                    className="flex flex-col items-center justify-center p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl hover:from-red-100 hover:to-pink-100 transition-all duration-200 group"
                  >
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-red-200">
                      <FaFilePdf className="w-6 h-6 text-red-600" />
                    </div>
                    <span className="font-semibold text-gray-900">Download PDF</span>
                    <span className="text-sm text-gray-600">High quality</span>
                  </button>

                  <button
                    onClick={handlePrintReport}
                    disabled={isPrinting}
                    className="flex flex-col items-center justify-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl hover:from-blue-100 hover:to-cyan-100 transition-all duration-200 group"
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-200">
                      <FaPrint className="w-6 h-6 text-blue-600" />
                    </div>
                    <span className="font-semibold text-gray-900">Print Report</span>
                    <span className="text-sm text-gray-600">{isPrinting ? 'Preparing...' : 'Hard copy'}</span>
                  </button>

                  <button
                    onClick={shareReport}
                    className="flex flex-col items-center justify-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl hover:from-green-100 hover:to-emerald-100 transition-all duration-200 group"
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-green-200">
                      <FaShare className="w-6 h-6 text-green-600" />
                    </div>
                    <span className="font-semibold text-gray-900">Share</span>
                    <span className="text-sm text-gray-600">With family/vet</span>
                  </button>

                  <button
                    onClick={() => downloadReport('excel')}
                    className="flex flex-col items-center justify-center p-4 bg-gradient-to-r from-green-50 to-lime-50 rounded-2xl hover:from-green-100 hover:to-lime-100 transition-all duration-200 group"
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-green-200">
                      <FaFileExcel className="w-6 h-6 text-purple-600" />
                    </div>
                    <span className="font-semibold text-gray-900">Export Data</span>
                    <span className="text-sm text-gray-600">Excel format</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Report Details */}
          <div className="lg:col-span-1">
            {/* Selected Report Details */}
            {selectedReport ? (
              <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Report Details</h3>
                  <div className="flex space-x-2">
                    <button className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
                      <FaEdit className="w-4 h-4 text-gray-700" />
                    </button>
                    <button className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
                      <FaTrash className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>
                </div>

                {/* Report Header */}
                <div className="mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center">
                      <FaFileMedical className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-gray-900">{selectedReport.petName}</h4>
                      <p className="text-gray-600">{selectedReport.reportType}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-semibold text-gray-900">{formatDate(selectedReport.date)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-600">Veterinarian</p>
                      <p className="font-semibold text-gray-900">{selectedReport.veterinarian}</p>
                    </div>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="mb-6">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">Key Metrics</h5>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <FaWeight className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-700">Weight</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedReport.keyMetrics.weight}</p>
                    </div>
                    <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <FaTemperatureHigh className="w-4 h-4 text-red-600" />
                        <span className="text-sm font-medium text-gray-700">Temperature</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedReport.keyMetrics.temperature}</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <FaHeartbeat className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-700">Heart Rate</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedReport.keyMetrics.heartRate}</p>
                    </div>
                    <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <FaChartLine className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-medium text-gray-700">Blood Pressure</span>
                      </div>
                      <p className="text-lg font-bold text-gray-900">{selectedReport.keyMetrics.bloodPressure}</p>
                    </div>
                  </div>
                </div>

                {/* Findings & Recommendations */}
                <div className="space-y-6">
                  <div>
                    <h5 className="text-lg font-semibold text-gray-900 mb-2">Findings</h5>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-700">{selectedReport.findings}</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-900 mb-2">Recommendations</h5>
                    <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-4">
                      <div className="flex items-start space-x-2">
                        <FaClipboardCheck className="w-5 h-5 text-purple-600 mt-0.5" />
                        <p className="text-gray-700">{selectedReport.recommendations}</p>
                      </div>
                    </div>
                  </div>

                  {/* Lab Results */}
                  <div>
                    <h5 className="text-lg font-semibold text-gray-900 mb-2">Lab Results</h5>
                    <div className="space-y-2">
                      {Object.entries(selectedReport.labResults).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-2 border-b border-gray-200">
                          <span className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            value === 'Normal' || value === 'Healthy' || value === 'Optimal' 
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Attachments */}
                  <div>
                    <h5 className="text-lg font-semibold text-gray-900 mb-2">Attachments</h5>
                    <div className="space-y-2">
                      {selectedReport.attachments.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                          <div className="flex items-center space-x-3">
                            <FaFilePdf className="w-5 h-5 text-red-500" />
                            <span className="text-sm text-gray-700">{file}</span>
                          </div>
                          <button className="text-purple-600 hover:text-purple-700">
                            <FaCloudDownloadAlt className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Empty State */
              <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
                <div className="text-center py-12">
                  <FaFileMedical className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No Report Selected</h3>
                  <p className="text-gray-500">Select a report from the list to view details</p>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl shadow-2xl border border-white/20 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Health Trends</h3>
              
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Monthly Checkups</span>
                    <span className="text-sm font-bold text-emerald-600">+12%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-3/4"></div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Vaccination Rate</span>
                    <span className="text-sm font-bold text-green-600">98%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[98%]"></div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Follow-up Compliance</span>
                    <span className="text-sm font-bold text-blue-600">85%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[85%]"></div>
                  </div>
                </div>
              </div>

              {/* Reminders */}
              <div className="mt-8 pt-6 border-t border-emerald-200">
                <h4 className="font-semibold text-gray-900 mb-3">Upcoming Reminders</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                      <FaBell className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Buddy's Vaccination</p>
                      <p className="text-xs text-gray-600">Due in 2 weeks</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <FaHistory className="w-4 h-4 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Follow-up Checkup</p>
                      <p className="text-xs text-gray-600">Whiskers, next month</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FaPills className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Medication Refill</p>
                      <p className="text-xs text-gray-600">Max, due tomorrow</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>📊 All medical reports are securely stored and HIPAA compliant</p>
          <p className="mt-1">🔒 Data encrypted end-to-end for your pet's privacy</p>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        .animate-pulse {
          animation: pulse 3s ease-in-out infinite;
        }
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
      `}</style>
    </div>
  );
};

export default VatReport;