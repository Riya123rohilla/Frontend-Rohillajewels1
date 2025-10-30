import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiRefreshCw, FiImage } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const JewelryGallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeQuery, setActiveQuery] = useState('gold jewelry');
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  // Unsplash Access Key (replace with your actual key)
  const UNSPLASH_ACCESS_KEY = 'YOUR_ACCESS_KEY';

  // Available search queries
  const queries = [
    { value: 'gold jewelry', label: 'Gold Jewelry', icon: '🥇' },
    { value: 'diamond jewelry', label: 'Diamond Jewelry', icon: '💎' },
    { value: 'necklace', label: 'Necklaces', icon: '📿' }
  ];

  // Generate random price based on query
  const generatePrice = (query) => {
    if (query.includes('diamond')) {
      return Math.floor(Math.random() * 2500) + 500; // $500-$3000
    } else if (query.includes('gold')) {
      return Math.floor(Math.random() * 1500) + 300; // $300-$1800
    } else {
      return Math.floor(Math.random() * 1000) + 200; // $200-$1200
    }
  };

  // Generate product name based on query
  const generateProductName = (query, index) => {
    const goldNames = [
      'Classic Gold Ring',
      'Golden Harmony Necklace',
      'Luxury Gold Bracelet',
      'Gold Drop Earrings',
      'Vintage Gold Band',
      'Gold Statement Piece',
      'Royal Gold Pendant',
      'Elegant Gold Chain'
    ];

    const diamondNames = [
      'Diamond Solitaire Ring',
      'Diamond Tennis Bracelet',
      'Diamond Stud Earrings',
      'Diamond Pendant Necklace',
      'Brilliant Cut Diamond Ring',
      'Diamond Halo Engagement',
      'Diamond Eternity Band',
      'Diamond Drop Earrings'
    ];

    const necklaceNames = [
      'Pearl Strand Necklace',
      'Gold Chain Necklace',
      'Diamond Pendant Necklace',
      'Silver Link Necklace',
      'Gemstone Collar Necklace',
      'Layered Gold Necklace',
      'Crystal Bib Necklace',
      'Vintage Locket Necklace'
    ];

    if (query.includes('gold')) {
      return goldNames[index % goldNames.length];
    } else if (query.includes('diamond')) {
      return diamondNames[index % diamondNames.length];
    } else {
      return necklaceNames[index % necklaceNames.length];
    }
  };

  // Fetch images from Unsplash API
  const fetchGalleryImages = async (query = 'gold jewelry', forceRefresh = false) => {
    try {
      if (forceRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      // Check if access key is configured
      if (!UNSPLASH_ACCESS_KEY || UNSPLASH_ACCESS_KEY === 'YOUR_ACCESS_KEY') {
        console.warn('⚠️ Unsplash Access Key not configured. Using fallback data.');
        generateFallbackItems(query);
        return;
      }

      // Fetch from Unsplash API directly
      const response = await fetch(
        `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&count=12&orientation=square&content_filter=high`,
        {
          headers: {
            Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`
          }
        }
      );

      if (!response.ok) {
        throw new Error(`Unsplash API error: ${response.status}`);
      }

      const images = await response.json();

      // Transform API data into gallery item format
      const items = images.map((img, index) => ({
        id: img.id || `item-${Date.now()}-${index}`,
        url: img.urls.regular,
        thumbnail: img.urls.small,
        name: generateProductName(query, index),
        price: generatePrice(query),
        description: `Premium ${query} - Exquisite craftsmanship with finest materials`,
        photographer: img.user?.name || 'Unknown',
        photographerUrl: img.user?.links?.html || 'https://unsplash.com'
      }));

      setGalleryItems(items);
    } catch (error) {
      console.error('Error fetching gallery images:', error);
      // Set fallback items if API fails
      generateFallbackItems(query);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Generate fallback items if API fails
  const generateFallbackItems = (query) => {
    const fallbackImages = [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600&q=80',
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=600&q=80',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343a?w=600&q=80',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80',
      'https://images.unsplash.com/photo-1590858725746-2e4e8b8e8f8e?w=600&q=80'
    ];

    // Shuffle for variety
    const shuffled = [...fallbackImages].sort(() => 0.5 - Math.random());

    const items = shuffled.map((url, index) => ({
      id: `fallback-${Date.now()}-${index}`,
      url,
      thumbnail: url,
      name: generateProductName(query, index),
      price: generatePrice(query),
      description: `Premium ${query} - Exquisite craftsmanship with finest materials`,
      photographer: 'Unsplash',
      photographerUrl: 'https://unsplash.com'
    }));

    setGalleryItems(items);
    setLoading(false);
    setRefreshing(false);
  };  // Handle query change
  const handleQueryChange = (query) => {
    setActiveQuery(query);
    fetchGalleryImages(query);
  };

  // Handle refresh
  const handleRefresh = () => {
    fetchGalleryImages(activeQuery, true);
  };

  // Handle Add to Cart
  const handleAddToCart = async (item) => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      // Create a product object for the gallery item
      const product = {
        _id: item.id,
        name: item.name,
        price: item.price,
        description: item.description,
        image: item.url,
        category: activeQuery.includes('gold') ? 'Gold Jewelry' : activeQuery.includes('diamond') ? 'Diamond Jewelry' : 'Necklaces'
      };

      await addToCart(product, 1);
      alert(`${item.name} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Error adding item to cart. Please try again.');
    }
  };

  // Load images on mount
  useEffect(() => {
    fetchGalleryImages(activeQuery);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-cream via-white to-luxury-cream/30 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <FiImage className="text-4xl text-rose-gold" />
            <h1 className="text-5xl font-display font-bold text-luxury-black">
              Jewelry <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-gold to-luxury-gold">Gallery</span>
            </h1>
          </div>
          <p className="text-lg text-gray-900 font-medium max-w-2xl mx-auto">
            Discover stunning jewelry pieces - Real photos powered by Unsplash API with "gold jewelry", "diamond jewelry", and "necklace" queries
          </p>
        </motion.div>

        {/* Query Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          {queries.map((query) => (
            <button
              key={query.value}
              onClick={() => handleQueryChange(query.value)}
              className={`px-6 py-3 rounded-full font-semibold transition-all flex items-center gap-2 ${
                activeQuery === query.value
                  ? 'bg-gradient-to-r from-luxury-gold to-rose-gold text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              <span>{query.icon}</span>
              <span>{query.label}</span>
            </button>
          ))}
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="px-6 py-3 rounded-full font-semibold bg-white text-gray-700 hover:bg-gray-100 border border-gray-300 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <FiRefreshCw className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </motion.div>

        {/* Loading Indicator */}
        {refreshing && (
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-gold/10 to-luxury-gold/10 rounded-full">
              <div className="w-4 h-4 border-2 border-rose-gold border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm font-bold text-gray-800">Fetching fresh images from Unsplash API...</span>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={item.url}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-gradient-to-r from-rose-gold to-luxury-gold text-white px-3 py-1 rounded-full text-xs font-bold">
                  NEW
                </div>
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold">
                  📷 Unsplash
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-luxury-black mb-2 line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-800 font-medium mb-3 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold to-luxury-gold">
                    ${item.price}
                  </span>
                  <span className="text-xs text-gray-700 font-semibold">
                    Free Shipping
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(item)}
                  className="w-full bg-gradient-to-r from-luxury-gold to-rose-gold text-white py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  <FiShoppingCart />
                  Add to Cart
                </button>

                {/* Photographer Credit */}
                {item.photographer && (
                  <div className="mt-3 text-center">
                    <a
                      href={item.photographerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-gray-700 hover:text-luxury-gold transition-colors font-medium"
                    >
                      Photo by {item.photographer}
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {galleryItems.length === 0 && !loading && (
          <div className="text-center py-16">
            <p className="text-gray-800 text-lg font-medium">No items found. Try refreshing!</p>
          </div>
        )}

        {/* API Attribution */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-gray-700 font-medium">
            Images powered by{' '}
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-luxury-gold hover:text-rose-gold font-bold"
            >
              Unsplash API
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default JewelryGallery;
