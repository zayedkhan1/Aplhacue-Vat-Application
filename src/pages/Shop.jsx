import { useState, useEffect } from 'react';
import { FaShoppingCart, FaHeart, FaStar, FaSearch, FaFilter, FaSortAmountDown, FaPlus, FaMinus, FaTruck, FaShieldAlt, FaSync, FaTag, FaCheck, FaTimes, FaShoppingBag, FaEye, FaShare, FaArrowRight, FaCreditCard, FaLock, FaBoxOpen, FaLeaf, FaPaw, FaMedkit, FaBone, FaUtensils, FaWeight } from 'react-icons/fa';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(true);
  const [cartTotal, setCartTotal] = useState(0);
  const [showCart, setShowCart] = useState(false);

  // Mock Products Data
  const productCategories = [
    { id: 'all', name: 'All Products', icon: FaShoppingBag },
    { id: 'food', name: 'Pet Food', icon: FaUtensils },
    { id: 'medicine', name: 'Medications', icon: FaMedkit },
    { id: 'supplements', name: 'Supplements', icon: FaLeaf },
    { id: 'toys', name: 'Toys & Accessories', icon: FaPaw },
    { id: 'grooming', name: 'Grooming', icon: FaBone },
    { id: 'equipment', name: 'Medical Equipment', icon: FaWeight },
  ];

  const fetchProducts = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockProducts = [
      {
        id: 1,
        name: 'Premium Dog Food - Healthy Digest',
        category: 'food',
        price: 49.99,
        originalPrice: 59.99,
        rating: 4.8,
        reviews: 124,
        image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&h=400&fit=crop',
        description: 'High-protein, grain-free formula for optimal canine health',
        features: ['Grain-Free', 'High Protein', 'Omega-3 & 6', 'No Artificial Colors'],
        inStock: true,
        stock: 45,
        brand: 'HealthyPaws',
        weight: '15kg',
        discount: 17,
        tags: ['Best Seller', 'New Arrival']
      },
      {
        id: 2,
        name: 'Joint Care Supplements',
        category: 'supplements',
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.9,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop',
        description: 'Advanced formula for joint health and mobility support',
        features: ['Glucosamine', 'Chondroitin', 'MSM', 'Hyaluronic Acid'],
        inStock: true,
        stock: 23,
        brand: 'VetGrade',
        weight: '120 Tablets',
        discount: 25,
        tags: ['Vet Recommended']
      },
      {
        id: 3,
        name: 'Professional Grooming Kit',
        category: 'grooming',
        price: 79.99,
        originalPrice: 99.99,
        rating: 4.7,
        reviews: 56,
        image: 'https://images.unsplash.com/photo-1591946653358-5a2d4e2b3b5f?w=400&h=400&fit=crop',
        description: 'Complete grooming set for professional results at home',
        features: ['6 Piece Set', 'Stainless Steel', 'Anti-Slip Handle', 'Case Included'],
        inStock: true,
        stock: 12,
        brand: 'GroomPro',
        weight: '2.5kg',
        discount: 20,
        tags: ['Professional']
      },
      {
        id: 4,
        name: 'Interactive Puzzle Toy',
        category: 'toys',
        price: 24.99,
        originalPrice: 29.99,
        rating: 4.6,
        reviews: 203,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w-400&h=400&fit=crop',
        description: 'Mental stimulation toy for intelligent pets',
        features: ['Treat Dispenser', 'Adjustable Difficulty', 'Non-Toxic Material', 'Durable'],
        inStock: false,
        stock: 0,
        brand: 'SmartPet',
        weight: '0.8kg',
        discount: 17,
        tags: ['Interactive', 'Best Seller']
      },
      {
        id: 5,
        name: 'Flea & Tick Prevention',
        category: 'medicine',
        price: 34.99,
        originalPrice: 44.99,
        rating: 4.9,
        reviews: 312,
        image: 'https://images.unsplash.com/photo-1583336663277-620dc1996580?w=400&h=400&fit=crop',
        description: 'Monthly topical treatment for comprehensive parasite protection',
        features: ['Waterproof', '8-Week Protection', 'Vet Approved', 'Easy Application'],
        inStock: true,
        stock: 67,
        brand: 'ProtectPet',
        weight: '3 Doses',
        discount: 22,
        tags: ['Essential', 'Vet Choice']
      },
      {
        id: 6,
        name: 'Digital Pet Scale',
        category: 'equipment',
        price: 129.99,
        originalPrice: 159.99,
        rating: 4.8,
        reviews: 45,
        image: 'https://images.unsplash.com/photo-1579168765467-3b235f938439?w=400&h=400&fit=crop',
        description: 'Precision digital scale for accurate weight monitoring',
        features: ['LCD Display', 'Auto-Off', 'Capacity 150kg', 'Non-Slip Surface'],
        inStock: true,
        stock: 8,
        brand: 'HealthTrack',
        weight: '3.2kg',
        discount: 19,
        tags: ['Digital', 'Professional']
      },
      {
        id: 7,
        name: 'Organic Cat Treats',
        category: 'food',
        price: 19.99,
        originalPrice: 24.99,
        rating: 4.5,
        reviews: 178,
        image: 'https://images.unsplash.com/photo-1514888286974-6d03bde4ba14?w=400&h=400&fit=crop',
        description: 'All-natural, grain-free treats for feline friends',
        features: ['Organic Ingredients', 'Grain-Free', 'No Preservatives', 'Salmon Flavor'],
        inStock: true,
        stock: 34,
        brand: 'NatureCat',
        weight: '200g',
        discount: 20,
        tags: ['Organic', 'New Arrival']
      },
      {
        id: 8,
        name: 'Pet First Aid Kit',
        category: 'equipment',
        price: 49.99,
        originalPrice: 64.99,
        rating: 4.9,
        reviews: 92,
        image: 'https://images.unsplash.com/photo-1516549655669-df6654e435de?w=400&h=400&fit=crop',
        description: 'Comprehensive emergency kit for pet care',
        features: ['50+ Items', 'Waterproof Case', 'Instruction Manual', 'Portable'],
        inStock: true,
        stock: 15,
        brand: 'SafePet',
        weight: '1.5kg',
        discount: 23,
        tags: ['Essential', 'Emergency']
      }
    ];
    
    setProducts(mockProducts);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchProducts();
    // Load cart from localStorage
    const savedCart = JSON.parse(localStorage.getItem('vetShopCart')) || [];
    setCart(savedCart);
    
    const savedWishlist = JSON.parse(localStorage.getItem('vetShopWishlist')) || [];
    setWishlist(savedWishlist);
  }, []);

  useEffect(() => {
    localStorage.setItem('vetShopCart', JSON.stringify(cart));
    localStorage.setItem('vetShopWishlist', JSON.stringify(wishlist));
    
    // Calculate cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setCartTotal(total);
  }, [cart, wishlist]);

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setIsModalOpen(true);
  };

  const closeProductModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const addToCart = (product, qty = 1) => {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + qty }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: qty }]);
    }
    
    closeProductModal();
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const filteredProducts = products
    .filter(product => {
      if (activeCategory !== 'all' && product.category !== activeCategory) return false;
      if (searchTerm && !product.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <FaStar
        key={index}
        className={`w-4 h-4 ${index < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const getCategoryIcon = (categoryId) => {
    const category = productCategories.find(cat => cat.id === categoryId);
    return category ? category.icon : FaShoppingBag;
  };

  return (
    <div className="min-h-screen mt-15 bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Animated Background */}
      {/* <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div> */}

      <div className="relative max-w-9xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <FaShoppingCart className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Pet<span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Vet</span> Shop
              </h1>
              <p className="text-lg text-gray-600 mt-2">Premium veterinary products for your pet's health</p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-purple-600">{products.length}</div>
              <div className="text-sm text-gray-600">Premium Products</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-pink-600">{cart.length}</div>
              <div className="text-sm text-gray-600">In Your Cart</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-green-600">4.8</div>
              <div className="text-sm text-gray-600">Avg Rating</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="text-2xl font-bold text-blue-600">Free</div>
              <div className="text-sm text-gray-600">Shipping Over $50</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column - Filters & Categories */}
          <div className="lg:col-span-1">
            {/* Search Bar */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Search Products</h3>
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {productCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-left transition-all duration-200 ${
                        activeCategory === category.id
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-purple-50 hover:text-purple-600'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sort & Filter */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Sort & Filter</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-3">Quick Filters</h4>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-3">
                      <input type="checkbox" className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" />
                      <span className="text-sm text-gray-700">In Stock Only</span>
                    </label>
                    <label className="flex items-center space-x-3">
                      <input type="checkbox" className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" />
                      <span className="text-sm text-gray-700">On Sale</span>
                    </label>
                    <label className="flex items-center space-x-3">
                      <input type="checkbox" className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500" />
                      <span className="text-sm text-gray-700">Vet Recommended</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Products & Cart */}
          <div className="lg:col-span-3">
            {/* Cart Preview */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Your Shopping Cart</h3>
                <button
                  onClick={() => setShowCart(!showCart)}
                  className="relative flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-semibold hover:shadow-lg transition-all duration-200"
                >
                  <FaShoppingCart className="w-5 h-5" />
                  <span>Cart ({cart.length})</span>
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </button>
              </div>

              {showCart && cart.length > 0 ? (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
                          <FaShoppingBag className="w-8 h-8 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{item.name}</h4>
                          <p className="text-sm text-gray-600">{item.brand}</p>
                          <p className="text-lg font-bold text-purple-600">${item.price.toFixed(2)}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300"
                          >
                            <FaMinus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300"
                          >
                            <FaPlus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                        >
                          <FaTimes className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-700">Subtotal</span>
                      <span className="text-xl font-bold text-gray-900">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-700">Shipping</span>
                      <span className="text-green-600 font-medium">Free</span>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-lg font-bold text-gray-900">Total</span>
                      <span className="text-2xl font-bold text-purple-600">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-semibold hover:shadow-lg transition-all duration-200">
                      <FaCreditCard className="inline w-5 h-5 mr-2" />
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              ) : showCart ? (
                <div className="text-center py-8">
                  <FaShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Your cart is empty</p>
                  <p className="text-sm text-gray-500">Add some products to get started</p>
                </div>
              ) : null}
            </div>

            {/* Products Grid */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-6">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-gray-900">
                  {isLoading ? 'Loading Products...' : `${filteredProducts.length} Products Found`}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">View:</span>
                  <button className="p-2 bg-purple-100 text-purple-600 rounded-xl">
                    Grid
                  </button>
                  <button className="p-2 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200">
                    List
                  </button>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((skeleton) => (
                    <div key={skeleton} className="bg-gray-100 rounded-2xl p-6 animate-pulse">
                      <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => {
                    const CategoryIcon = getCategoryIcon(product.category);
                    const isInWishlist = wishlist.includes(product.id);

                    return (
                      <div key={product.id} className="group bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl hover:border-purple-300 transition-all duration-300 overflow-hidden">
                        {/* Product Image */}
                        <div className="relative h-48 overflow-hidden">
                          <div className="w-full h-full bg-gradient-to-r from-purple-100 to-pink-100 flex items-center justify-center">
                            <CategoryIcon className="w-20 h-20 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                          </div>
                          
                          {/* Tags & Badges */}
                          <div className="absolute top-3 left-3 flex flex-col space-y-1">
                            {product.discount > 0 && (
                              <span className="px-2 py-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold rounded-full">
                                -{product.discount}%
                              </span>
                            )}
                            {product.tags.map((tag, index) => (
                              <span key={index} className="px-2 py-1 bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-medium rounded-full border border-white/20">
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Wishlist Button */}
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white hover:scale-110 transition-all duration-200"
                          >
                            <FaHeart className={`w-5 h-5 ${isInWishlist ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`} />
                          </button>

                          {/* Stock Status */}
                          {!product.inStock && (
                            <div className="absolute bottom-0 left-0 right-0 bg-red-500/90 text-white text-center py-2">
                              Out of Stock
                            </div>
                          )}
                        </div>

                        {/* Product Info */}
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-purple-600 transition-colors line-clamp-1">
                                {product.name}
                              </h4>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <CategoryIcon className="w-4 h-4" />
                                <span>{product.brand}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center space-x-2">
                                <span className="text-2xl font-bold text-purple-600">${product.price.toFixed(2)}</span>
                                {product.originalPrice && (
                                  <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Description */}
                          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                          {/* Features */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {product.features.slice(0, 2).map((feature, index) => (
                              <span key={index} className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded-lg">
                                {feature}
                              </span>
                            ))}
                          </div>

                          {/* Rating & Stock */}
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center">
                                {renderStars(product.rating)}
                              </div>
                              <span className="text-sm text-gray-600">({product.reviews})</span>
                            </div>
                            <div className="text-sm text-gray-600">
                              {product.inStock ? (
                                <span className="text-green-600 flex items-center">
                                  <FaCheck className="w-3 h-3 mr-1" />
                                  {product.stock} in stock
                                </span>
                              ) : (
                                <span className="text-red-600">Out of stock</span>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex space-x-2">
                            <button
                              onClick={() => openProductModal(product)}
                              className="flex-1 flex items-center justify-center space-x-2 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors group"
                            >
                              <FaEye className="w-4 h-4 group-hover:text-purple-600" />
                              <span>Quick View</span>
                            </button>
                            <button
                              onClick={() => addToCart(product, 1)}
                              disabled={!product.inStock}
                              className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl font-semibold transition-all duration-200 ${
                                product.inStock
                                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
                                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                              }`}
                            >
                              <FaShoppingCart className="w-4 h-4" />
                              <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FaSearch className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No Products Found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features Bar */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FaTruck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Free Shipping</h4>
                <p className="text-sm text-gray-600">On orders over $50</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FaShieldAlt className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Quality Guarantee</h4>
                <p className="text-sm text-gray-600">Vet-approved products</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FaSync className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Easy Returns</h4>
                <p className="text-sm text-gray-600">30-day return policy</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-white/20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <FaLock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Secure Payment</h4>
                <p className="text-sm text-gray-600">100% secure checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              {/* Modal Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h2>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      {renderStars(selectedProduct.rating)}
                      <span className="ml-2 text-gray-600">({selectedProduct.reviews} reviews)</span>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      {selectedProduct.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
                <button
                  onClick={closeProductModal}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <FaTimes className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Product Image & Actions */}
                <div>
                  <div className="w-full h-64 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center mb-6">
                    <div className="text-6xl">
                      {getCategoryIcon(selectedProduct.category)({ className: "w-32 h-32 text-purple-400" })}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4 mb-6">
                    <button
                      onClick={() => toggleWishlist(selectedProduct.id)}
                      className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-2xl font-semibold ${
                        wishlist.includes(selectedProduct.id)
                          ? 'bg-red-100 text-red-600 hover:bg-red-200'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <FaHeart className="w-5 h-5" />
                      <span>{wishlist.includes(selectedProduct.id) ? 'In Wishlist' : 'Add to Wishlist'}</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center space-x-2 py-3 bg-gray-100 text-gray-700 rounded-2xl font-semibold hover:bg-gray-200">
                      <FaShare className="w-5 h-5" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div>
                  {/* Price & Brand */}
                  <div className="mb-6">
                    <div className="flex items-baseline space-x-3 mb-2">
                      <span className="text-4xl font-bold text-purple-600">${selectedProduct.price.toFixed(2)}</span>
                      {selectedProduct.originalPrice && (
                        <span className="text-xl text-gray-400 line-through">${selectedProduct.originalPrice.toFixed(2)}</span>
                      )}
                      {selectedProduct.discount > 0 && (
                        <span className="px-3 py-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-full">
                          Save {selectedProduct.discount}%
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-gray-600">
                      <span className="flex items-center">
                        <FaTag className="w-4 h-4 mr-2" />
                        {selectedProduct.brand}
                      </span>
                      <span className="flex items-center">
                        <FaWeight className="w-4 h-4 mr-2" />
                        {selectedProduct.weight}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Description</h4>
                    <p className="text-gray-700">{selectedProduct.description}</p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-3">Key Features</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedProduct.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <FaCheck className="w-4 h-4 text-green-500" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quantity & Add to Cart */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-300"
                          >
                            <FaMinus className="w-4 h-4" />
                          </button>
                          <span className="w-16 text-center text-xl font-bold">{quantity}</span>
                          <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-300"
                          >
                            <FaPlus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-sm text-gray-600">
                          {selectedProduct.stock} units available
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <button
                        onClick={() => addToCart(selectedProduct, quantity)}
                        disabled={!selectedProduct.inStock}
                        className={`flex-1 flex items-center justify-center space-x-3 py-4 rounded-2xl font-semibold transition-all duration-200 ${
                          selectedProduct.inStock
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:scale-105'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <FaShoppingCart className="w-5 h-5" />
                        <span>{selectedProduct.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                        {selectedProduct.inStock && (
                          <span className="text-sm opacity-90">• ${(selectedProduct.price * quantity).toFixed(2)}</span>
                        )}
                      </button>
                      <button className="px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-2xl font-semibold hover:shadow-lg transition-all duration-200">
                        <FaCreditCard className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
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
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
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

export default Shop;