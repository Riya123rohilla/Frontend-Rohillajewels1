import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    try {
      await addToCart(product._id, 1);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add to wishlist');
      return;
    }
    setIsWishlisted(!isWishlisted);
  };

  const discountedPrice = product.discount 
    ? product.price - (product.price * product.discount / 100)
    : product.price;

  return (
    <Link to={`/product/${product._id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        className="card-luxury group cursor-pointer"
      >
        {/* Image Container */}
        <div className="relative overflow-hidden h-64 bg-pearl-white">
          <img
            src={product.images[0] || 'https://via.placeholder.com/400'}
            alt={product.name}
            className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute top-4 right-4 bg-rose-gold text-white px-3 py-1 rounded-full text-sm font-bold">
              {product.discount}% OFF
            </div>
          )}

          {/* Hover Actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              className="p-3 bg-white rounded-full hover:bg-rose-gold hover:text-white transition-colors"
            >
              <FiShoppingCart className="text-xl" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleWishlist}
              className={`p-3 bg-white rounded-full transition-colors ${
                isWishlisted ? 'bg-rose-gold text-white' : 'hover:bg-rose-gold hover:text-white'
              }`}
            >
              <FiHeart className="text-xl" />
            </motion.button>
            <Link to={`/product/${product._id}`}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-white rounded-full hover:bg-rose-gold hover:text-white transition-colors"
              >
                <FiEye className="text-xl" />
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-rose-gold font-semibold">{product.category}</span>
            <span className="text-sm text-gray-500">{product.material}</span>
          </div>
          
          <h3 className="text-lg font-playfair font-semibold mb-2 line-clamp-1 group-hover:text-rose-gold transition-colors">
            {product.name}
          </h3>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <span key={i}>{i < Math.floor(product.rating) ? '★' : '☆'}</span>
              ))}
            </div>
            <span className="text-sm text-gray-500 ml-2">({product.numReviews || 0})</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              {product.discount > 0 ? (
                <div>
                  <span className="text-xl font-bold text-rose-gold">₹{discountedPrice.toLocaleString()}</span>
                  <span className="text-sm text-gray-500 line-through ml-2">₹{product.price.toLocaleString()}</span>
                </div>
              ) : (
                <span className="text-xl font-bold text-rose-gold">₹{product.price.toLocaleString()}</span>
              )}
            </div>
            {product.stock < 10 && product.stock > 0 && (
              <span className="text-xs text-red-500">Only {product.stock} left</span>
            )}
            {product.stock === 0 && (
              <span className="text-xs text-red-500 font-bold">Out of Stock</span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
