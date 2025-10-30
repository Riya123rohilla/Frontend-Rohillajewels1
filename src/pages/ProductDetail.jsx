import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiStar } from 'react-icons/fi';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import JewelryViewer3D from '../components/JewelryViewer3D';
import Loader from '../components/Loader';
import axios from 'axios';

const ProductDetail = () => {
  const { id } = useParams();
  const { product, loading } = useProduct(id);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [productImages, setProductImages] = useState([]);
  const [loadingImages, setLoadingImages] = useState(true);
  const [imageZoom, setImageZoom] = useState(false);
  const [customization, setCustomization] = useState({
    metal: '',
    stone: '',
    size: ''
  });

  // Fetch additional images from API when product loads
  useEffect(() => {
    const fetchProductImages = async () => {
      if (!product) return;
      
      setLoadingImages(true);
      try {
        // Fetch images from our backend API
        const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
        const response = await axios.get(`${API_URL}/api/products/${product._id}/images`);
        
        if (response.data.success && response.data.images.length > 0) {
          setProductImages(response.data.images);
        } else {
          // Fallback to product's existing images
          setProductImages(product.images || [
            'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600',
            'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600',
            'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600'
          ]);
        }
      } catch (error) {
        console.error('Error fetching images:', error);
        // Fallback to product images or placeholder
        setProductImages(product.images || [
          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600',
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600',
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600',
          'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600',
          'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'
        ]);
      } finally {
        setLoadingImages(false);
      }
    };

    fetchProductImages();
  }, [product]);

  if (loading) return <Loader />;
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Product not found</h2>
        <p className="text-gray-600 dark:text-gray-400">The product you're looking for doesn't exist.</p>
      </div>
    </div>
  );

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    try {
      await addToCart(product._id, quantity, customization);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Images & 3D Viewer */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="card-luxury p-6 mb-4"
            >
              {loadingImages ? (
                <div className="w-full h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-gold mx-auto mb-2"></div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">Loading images from API...</p>
                  </div>
                </div>
              ) : (
                <>
                  <motion.img
                    whileHover={{ scale: 1.02 }}
                    src={productImages[selectedImage] || productImages[0]}
                    alt={product.name}
                    onClick={() => setImageZoom(true)}
                    className="w-full h-96 object-cover rounded-lg mb-4 cursor-zoom-in hover:shadow-2xl transition-all duration-300"
                  />
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                    {productImages.map((img, index) => (
                      <motion.img
                        key={index}
                        whileHover={{ scale: 1.1, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        src={img}
                        alt={`${product.name} ${index + 1}`}
                        onClick={() => setSelectedImage(index)}
                        className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition-all ${
                          selectedImage === index 
                            ? 'border-rose-gold shadow-lg ring-2 ring-rose-gold/30' 
                            : 'border-transparent hover:border-rose-gold/50'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                      {productImages.length} images • Click thumbnails to view
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Click main image to zoom
                    </p>
                  </div>
                </>
              )}
            </motion.div>

            {/* Image Zoom Modal */}
            {imageZoom && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setImageZoom(false)}
                className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
              >
                <motion.img
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className="max-w-full max-h-full object-contain"
                />
                <button
                  onClick={() => setImageZoom(false)}
                  className="absolute top-4 right-4 text-white text-4xl hover:text-rose-gold transition-colors"
                >
                  ×
                </button>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black/50 px-4 py-2 rounded-lg">
                  Image {selectedImage + 1} of {productImages.length} • Click anywhere to close
                </div>
              </motion.div>
            )}

            {/* 3D Viewer */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <JewelryViewer3D modelUrl={product.modelUrl} />
            </motion.div>
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-rose-gold font-semibold">{product.category}</span>
              <span className="text-gray-400 dark:text-gray-500">•</span>
              <span className="text-gray-700 dark:text-gray-300 font-medium">{product.material}</span>
            </div>

            <h1 className="text-4xl font-playfair font-bold mb-4 text-gray-900 dark:text-white">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-500 text-xl">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              <span className="ml-2 text-gray-700 dark:text-gray-300 font-medium">
                {product.rating} ({product.numReviews || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-rose-gold">
                ₹{product.price.toLocaleString()}
              </span>
              {product.discount > 0 && (
                <span className="ml-4 text-xl text-gray-500 dark:text-gray-400 line-through">
                  ₹{(product.price * (1 + product.discount / 100)).toLocaleString()}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-800 dark:text-gray-200 mb-6 leading-relaxed font-medium">
              {product.description}
            </p>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock > 0 ? (
                <span className="text-green-600 dark:text-green-400 font-semibold">✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className="text-red-600 dark:text-red-400 font-semibold">✗ Out of Stock</span>
              )}
            </div>

            {/* Customization */}
            {product.customization && (
              <div className="card-luxury p-4 mb-6">
                <h3 className="font-playfair font-bold text-xl mb-4 text-gray-900 dark:text-white">Customize Your Piece</h3>
                
                {product.customization.metals && product.customization.metals.length > 0 && (
                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2 text-gray-800 dark:text-gray-200">Metal Type</label>
                    <select
                      value={customization.metal}
                      onChange={(e) => setCustomization({ ...customization, metal: e.target.value })}
                      className="w-full px-4 py-2 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      <option value="">Select Metal</option>
                      {product.customization.metals.map(metal => (
                        <option key={metal} value={metal}>{metal}</option>
                      ))}
                    </select>
                  </div>
                )}

                {product.customization.stones && product.customization.stones.length > 0 && (
                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2 text-gray-800 dark:text-gray-200">Stone Type</label>
                    <select
                      value={customization.stone}
                      onChange={(e) => setCustomization({ ...customization, stone: e.target.value })}
                      className="w-full px-4 py-2 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      <option value="">Select Stone</option>
                      {product.customization.stones.map(stone => (
                        <option key={stone} value={stone}>{stone}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <label className="font-semibold text-gray-800 dark:text-gray-200">Quantity:</label>
              <div className="flex items-center border border-rose-gold/30 rounded-lg bg-white dark:bg-gray-800">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-rose-gold/10 text-gray-800 dark:text-gray-200 font-bold"
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-rose-gold/30 text-gray-900 dark:text-white font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 hover:bg-rose-gold/10 text-gray-800 dark:text-gray-200 font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 btn-luxury flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiShoppingCart />
                Add to Cart
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border-2 border-rose-gold text-rose-gold rounded-lg hover:bg-rose-gold hover:text-white transition-all"
              >
                <FiHeart />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-3xl font-playfair font-bold mb-8 text-center text-gray-900 dark:text-white">Customer Reviews</h2>
          <div className="card-luxury p-8">
            {product.reviews && product.reviews.length > 0 ? (
              <div className="space-y-6">
                {product.reviews.map((review, index) => (
                  <div key={index} className="border-b border-rose-gold/20 pb-6 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900 dark:text-white">{review.name}</span>
                      <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 font-medium">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400">No reviews yet. Be the first to review!</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail;
