import { useState, useRef } from 'react';
import { FaRobot, FaUpload, FaImage, FaTextHeight, FaMicrophone, FaMagic, FaBrain, FaChartLine, FaHistory, FaLightbulb, FaDownload, FaShare, FaCopy, FaArrowRight, FaSpinner, FaCamera, FaFileAlt, FaPlay, FaStop, FaVolumeUp, FaSync } from 'react-icons/fa';

const AIAnalysis = () => {
  const [activeTab, setActiveTab] = useState('text');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [analysisHistory, setAnalysisHistory] = useState([]);
  const [aiResponse, setAiResponse] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const fileInputRef = useRef(null);
  
  // Mock AI Analysis History
  const mockHistory = [
    {
      id: 1,
      type: 'image',
      query: 'dog_skin_condition.jpg',
      response: 'Detected mild dermatitis. Recommended: Antifungal shampoo, Omega-3 supplements.',
      timestamp: '2024-01-15 14:30',
      confidence: 92
    },
    {
      id: 2,
      type: 'text',
      query: 'My cat is sneezing frequently',
      response: 'Possible upper respiratory infection. Monitor temperature, ensure hydration.',
      timestamp: '2024-01-14 11:15',
      confidence: 87
    },
    {
      id: 3,
      type: 'image',
      query: 'pet_weight_chart.png',
      response: 'Weight trending upward. Adjust diet and increase exercise by 20%.',
      timestamp: '2024-01-13 09:45',
      confidence: 95
    }
  ];

  // Simulate AI Analysis
  const analyzeContent = async () => {
    if (activeTab === 'text' && !inputText.trim()) {
      alert('Please enter some text to analyze');
      return;
    }
    
    if (activeTab === 'image' && !selectedImage) {
      alert('Please upload an image to analyze');
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock AI response based on content
    const mockResponse = {
      id: Date.now(),
      type: activeTab,
      query: activeTab === 'text' ? inputText : 'Uploaded Image',
      response: activeTab === 'text' 
        ? `Based on your description "${inputText}", I detect symptoms of [Condition]. Recommendations: 
           1. Monitor temperature daily
           2. Increase hydration
           3. Consider veterinary consultation if symptoms persist
           4. Review diet and exercise routine
           
           Confidence Score: 89%
           Urgency Level: Moderate
           Estimated Recovery: 7-10 days with proper care`
        :
        `Image analysis complete:
           - Detected breed: Golden Retriever
           - Estimated age: 3-4 years
           - Health indicators: Normal
           - Skin condition: Healthy
           - Weight assessment: Optimal
           - Dental health: Good
           
           Overall Health Score: 94/100
           Recommendations: Continue current care routine`,
      timestamp: new Date().toLocaleString(),
      confidence: Math.floor(Math.random() * 20) + 80,
      insights: [
        'Potential early signs detected',
        'Nutritional adjustments recommended',
        'Follow-up in 2 weeks suggested'
      ]
    };

    setAiResponse(mockResponse);
    setIsAnalyzing(false);
    
    // Add to history
    setAnalysisHistory(prev => [mockResponse, ...prev]);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    // Voice recording implementation would go here
  };

  const speakResponse = () => {
    if (!aiResponse) return;
    
    setIsSpeaking(true);
    const speech = new SpeechSynthesisUtterance(aiResponse.response);
    speech.rate = 1.0;
    speech.pitch = 1.0;
    speech.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(speech);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const copyToClipboard = () => {
    if (!aiResponse) return;
    navigator.clipboard.writeText(aiResponse.response);
    alert('Response copied to clipboard!');
  };

  const resetAnalysis = () => {
    setAiResponse(null);
    setSelectedImage(null);
    setImagePreview(null);
    setInputText('');
  };

  return (
    <div className="min-h-screen mt-15 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Animated Background Elements */}
      {/* <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div> */}

      <div className="relative max-w-9xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <FaRobot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                AI <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Veterinary</span> Assistant
              </h1>
              <p className="text-lg text-gray-600 mt-2">Intelligent analysis for your pet's health</p>
            </div>
          </div>

          {/* Stats Bar */}
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-purple-600">95.3%</div>
              <div className="text-sm text-gray-600">Accuracy Rate</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-gray-600">Available</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-green-600">50K+</div>
              <div className="text-sm text-gray-600">Analyses</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-orange-600">&lt;2s</div>
              <div className="text-sm text-gray-600">Response Time</div>
            </div>
          </div> */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Input Section */}
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6">
              {/* Tabs */}
              <div className="flex space-x-2 mb-8">
                <button
                  onClick={() => setActiveTab('text')}
                  className={`flex items-center space-x-3 px-6 py-3 rounded-2xl transition-all duration-200 ${
                    activeTab === 'text'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FaTextHeight className="w-5 h-5" />
                  <span className="font-semibold">Text Analysis</span>
                </button>
                <button
                  onClick={() => setActiveTab('image')}
                  className={`flex items-center space-x-3 px-6 py-3 rounded-2xl transition-all duration-200 ${
                    activeTab === 'image'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <FaImage className="w-5 h-5" />
                  <span className="font-semibold">Image Analysis</span>
                </button>
              </div>

              {/* Input Area */}
              <div className="mb-8">
                {activeTab === 'text' ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-lg font-semibold text-gray-900">Describe your pet's symptoms</label>
                      <button
                        onClick={handleVoiceInput}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-2xl ${
                          isRecording ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                        }`}
                      >
                        <FaMicrophone className="w-4 h-4" />
                        <span>{isRecording ? 'Stop' : 'Voice Input'}</span>
                      </button>
                    </div>
                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Describe your pet's symptoms, behavior, or any concerns you have..."
                      className="w-full h-64 p-6 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all duration-200"
                      rows="6"
                    />
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>{inputText.length} characters</span>
                      <span>Minimum 10 characters recommended</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <label className="text-lg font-semibold text-gray-900 mb-4 block">Upload Pet Image</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Upload Area */}
                        <div 
                          onClick={() => fileInputRef.current.click()}
                          className="border-3 border-dashed border-gray-300 rounded-2xl p-8 text-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all duration-200"
                        >
                          <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <FaUpload className="w-10 h-10 text-purple-500" />
                          </div>
                          <p className="text-gray-700 font-medium mb-2">Click to upload image</p>
                          <p className="text-sm text-gray-500">JPG, PNG, or GIF up to 10MB</p>
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageUpload}
                            accept="image/*"
                            className="hidden"
                          />
                        </div>
                        
                        {/* Preview Area */}
                        <div className="bg-gray-50 rounded-2xl p-4">
                          {imagePreview ? (
                            <div className="relative">
                              <img
                                src={imagePreview}
                                alt="Preview"
                                className="w-full h-48 object-cover rounded-xl"
                              />
                              <button
                                onClick={() => {
                                  setSelectedImage(null);
                                  setImagePreview(null);
                                }}
                                className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                              >
                                ×
                              </button>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center h-48">
                              <FaCamera className="w-12 h-12 text-gray-300 mb-3" />
                              <p className="text-gray-500">No image selected</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Camera Option */}
                    <div className="bg-blue-50 rounded-2xl p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                          <FaCamera className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">Take a photo</p>
                          <p className="text-sm text-gray-600">Use your device camera for real-time analysis</p>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                          Open Camera
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* AI Processing Options */}
                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button className="flex flex-col items-center p-4 bg-purple-50 rounded-2xl hover:bg-purple-100 transition-colors">
                    <FaBrain className="w-6 h-6 text-purple-600 mb-2" />
                    <span className="text-sm font-medium text-gray-900">Deep Analysis</span>
                  </button>
                  <button className="flex flex-col items-center p-4 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors">
                    <FaChartLine className="w-6 h-6 text-blue-600 mb-2" />
                    <span className="text-sm font-medium text-gray-900">Trend Analysis</span>
                  </button>
                  <button className="flex flex-col items-center p-4 bg-green-50 rounded-2xl hover:bg-green-100 transition-colors">
                    <FaLightbulb className="w-6 h-6 text-green-600 mb-2" />
                    <span className="text-sm font-medium text-gray-900">Smart Insights</span>
                  </button>
                  <button className="flex flex-col items-center p-4 bg-orange-50 rounded-2xl hover:bg-orange-100 transition-colors">
                    <FaMagic className="w-6 h-6 text-orange-600 mb-2" />
                    <span className="text-sm font-medium text-gray-900">Quick Scan</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={analyzeContent}
                  disabled={isAnalyzing}
                  className={`flex-1 min-w-[200px] bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-8 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform transition-all duration-200 flex items-center justify-center space-x-3 ${
                    isAnalyzing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
                  }`}
                >
                  {isAnalyzing ? (
                    <>
                      <FaSpinner className="w-5 h-5 animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <FaRobot className="w-5 h-5" />
                      <span>Start AI Analysis</span>
                      <FaArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                
                <button
                  onClick={resetAnalysis}
                  className="px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  <FaSync className="inline w-4 h-4 mr-2" />
                  Reset
                </button>
              </div>
            </div>

            {/* AI Response Section */}
            {aiResponse && (
              <div className="mt-8 bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-2xl border border-white/20 p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
                      <FaRobot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">AI Analysis Complete</h3>
                      <p className="text-gray-600">{aiResponse.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      aiResponse.confidence > 90 ? 'bg-green-100 text-green-800' :
                      aiResponse.confidence > 80 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {aiResponse.confidence}% Confidence
                    </span>
                  </div>
                </div>

                {/* Response Content */}
                <div className="bg-white rounded-2xl p-6 mb-6 border border-gray-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Analysis Results</h4>
                  <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
                    {aiResponse.response}
                  </div>
                </div>

                {/* Key Insights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-purple-50 rounded-2xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <FaLightbulb className="w-4 h-4 text-purple-600" />
                      </div>
                      <span className="font-semibold text-gray-900">Key Insight</span>
                    </div>
                    <p className="text-gray-700">Early detection allows for more effective treatment</p>
                  </div>
                  <div className="bg-blue-50 rounded-2xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FaChartLine className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="font-semibold text-gray-900">Recommendation</span>
                    </div>
                    <p className="text-gray-700">Monitor symptoms for next 48 hours</p>
                  </div>
                  <div className="bg-green-50 rounded-2xl p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <FaBrain className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-semibold text-gray-900">Follow-up</span>
                    </div>
                    <p className="text-gray-700">Schedule vet visit if condition worsens</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={speakResponse}
                    disabled={isSpeaking}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl font-semibold hover:shadow-lg transition-all duration-200"
                  >
                    {isSpeaking ? <FaStop className="w-4 h-4" /> : <FaVolumeUp className="w-4 h-4" />}
                    <span>{isSpeaking ? 'Stop Speaking' : 'Hear Response'}</span>
                  </button>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    <FaCopy className="w-4 h-4" />
                    <span>Copy Results</span>
                  </button>
                  <button className="flex items-center space-x-2 px-6 py-3 bg-green-100 text-green-700 rounded-2xl font-semibold hover:bg-green-200 transition-colors">
                    <FaDownload className="w-4 h-4" />
                    <span>Export PDF</span>
                  </button>
                  <button className="flex items-center space-x-2 px-6 py-3 bg-purple-100 text-purple-700 rounded-2xl font-semibold hover:bg-purple-200 transition-colors">
                    <FaShare className="w-4 h-4" />
                    <span>Share Report</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - History & Info */}
          <div className="lg:col-span-1">
            {/* Analysis History */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                    <FaHistory className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Recent Analyses</h3>
                </div>
                <span className="text-sm text-gray-500">{analysisHistory.length} items</span>
              </div>

              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {analysisHistory.length > 0 ? (
                  analysisHistory.map((item) => (
                    <div key={item.id} className="bg-gray-50 rounded-2xl p-4 hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.type === 'image' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                        }`}>
                          {item.type === 'image' ? 'Image' : 'Text'}
                        </span>
                        <span className="text-xs text-gray-500">{item.timestamp}</span>
                      </div>
                      <p className="text-sm font-medium text-gray-900 mb-2 truncate">{item.query}</p>
                      <p className="text-sm text-gray-600 line-clamp-2">{item.response}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs font-medium text-gray-700">{item.confidence}% confident</span>
                        <button className="text-xs text-purple-600 hover:text-purple-700 font-medium">
                          View Details →
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <FaHistory className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No analysis history yet</p>
                    <p className="text-sm text-gray-400">Your analyses will appear here</p>
                  </div>
                )}
              </div>
            </div>

            {/* AI Capabilities */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl shadow-2xl border border-white/20 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">AI Capabilities</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <FaImage className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Image Analysis</p>
                    <p className="text-sm text-gray-600">Detect conditions from photos</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <FaTextHeight className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Symptom Analysis</p>
                    <p className="text-sm text-gray-600">Understand text descriptions</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <FaChartLine className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Trend Prediction</p>
                    <p className="text-sm text-gray-600">Forecast health progression</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <FaFileAlt className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Report Generation</p>
                    <p className="text-sm text-gray-600">Create detailed health reports</p>
                  </div>
                </div>
              </div>

              {/* Quick Tips */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">Quick Tips</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>Use clear, well-lit images for best results</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>Be specific when describing symptoms</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>AI analysis is supplementary, not diagnostic</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>Always consult a vet for serious concerns</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>⚠️ This AI assistant provides analysis based on machine learning patterns and should not replace professional veterinary advice.</p>
          <p className="mt-1">Always consult with a licensed veterinarian for medical decisions.</p>
        </div>
      </div>

      {/* Add animation styles */}
      {/* <style>{`
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
      `}</style> */}
    </div>
  );
};

export default AIAnalysis;