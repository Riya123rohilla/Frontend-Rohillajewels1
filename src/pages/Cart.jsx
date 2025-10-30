import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const Cart = () => {
  const { cart, loading, updateCartItem, removeFromCart, clearCart, getCartTotal } = useCart();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <FiShoppingBag className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Please Login to View Cart</h2>
          <p className="text-gray-600 mb-6">Sign in to access your shopping cart</p>
          <Link to="/login" className="btn-luxury">Login / Register</Link>
        </div>
      </div>
    );
  }

  if (loading) return <Loader />;

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <FiShoppingBag className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-6">Add some beautiful jewelry pieces to your cart</p>
          <Link to="/shop" className="btn-luxury">Start Shopping</Link>
        </div>
      </div>
    );
  }

  const handleQuantityChange = async (itemId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity < 1) return;
    try {
      await updateCartItem(itemId, newQuantity);
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const handleRemove = async (itemId) => {
    if (window.confirm('Remove this item from cart?')) {
      try {
        await removeFromCart(itemId);
      } catch (error) {
        console.error('Error removing item:', error);
      }
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your entire cart?')) {
      try {
        await clearCart();
      } catch (error) {
        console.error('Error clearing cart:', error);
      }
    }
  };

  const subtotal = getCartTotal();
  const shipping = subtotal > 5000 ? 0 : 200;
  const tax = subtotal * 0.18;
  const total = subtotal + shipping + tax;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Shopping Cart</h1>
            <p className="text-gray-700 font-medium">{cart.items.length} {cart.items.length === 1 ? 'item' : 'items'} in your cart</p>
          </div>
          {cart.items.length > 0 && (
            <button onClick={handleClearCart} className="text-red-600 hover:text-red-700 font-semibold">Clear Cart</button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <motion.div key={item._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-lg p-4 flex gap-4">
                <div className="w-32 h-32 flex-shrink-0">
                  <Link to={`/product/${item.product._id}`}>
                    <img
                      src={item.product.images?.[0] || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80'}
                      alt={item.product.name}
                      className="w-full h-full object-cover rounded-lg hover:shadow-xl transition-all"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80'; }}
                    />
                  </Link>
                </div>

                <div className="flex-grow">
                  <Link to={`/product/${item.product._id}`}>
                    <h3 className="text-xl font-bold mb-2 hover:text-rose-gold">{item.product.name}</h3>
                  </Link>
                  <p className="text-gray-600 text-sm mb-2">{item.product.category} • {item.product.material}</p>
                  <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold to-luxury-gold mb-4">₹{item.product.price}</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1">
                      <button onClick={() => handleQuantityChange(item._id, item.quantity, -1)} className="text-gray-600 hover:text-luxury-gold"><FiMinus /></button>
                      <span className="font-semibold px-3">{item.quantity}</span>
                      <button onClick={() => handleQuantityChange(item._id, item.quantity, 1)} className="text-gray-600 hover:text-luxury-gold"><FiPlus /></button>
                    </div>
                    <button onClick={() => handleRemove(item._id)} className="text-red-600 hover:text-red-700"><FiTrash2 size={20} /></button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold">₹{item.product.price * item.quantity}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between"><span>Subtotal:</span><span className="font-semibold">₹{subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping:</span><span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
                <div className="flex justify-between"><span>Tax (GST 18%):</span><span className="font-semibold">₹{tax.toFixed(2)}</span></div>
                <div className="border-t pt-3 flex justify-between text-xl font-bold"><span>Total:</span><span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-gold to-luxury-gold">₹{total.toFixed(2)}</span></div>
              </div>
              {subtotal < 5000 && (<p className="text-sm text-gray-600 mb-4">Add ₹{(5000 - subtotal).toFixed(2)} more for FREE shipping!</p>)}
              <Link to="/checkout" className="w-full bg-gradient-to-r from-luxury-gold to-rose-gold text-white py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all">
                Proceed to Checkout <FiArrowRight />
              </Link>
              <Link to="/shop" className="w-full mt-3 block text-center text-gray-600 hover:text-luxury-gold">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
