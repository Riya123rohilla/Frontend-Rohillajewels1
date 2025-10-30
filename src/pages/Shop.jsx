import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import axios from 'axios';

const Shop = () => {
  const [filters, setFilters] = useState({
    category: '',
    material: '',
    minPrice: '',
    maxPrice: '',
    search: ''
  });

  const { products, loading } = useProducts(filters);
  const [productsWithImages, setProductsWithImages] = useState([]);
  const [loadingImages, setLoadingImages] = useState(false);

  // Fetch images for all products when products change - using category-based Unsplash API
  useEffect(() => {
    const fetchAllProductImages = async () => {
      if (products.length === 0) {
        setProductsWithImages([]);
        return;
      }

      setLoadingImages(true);
      
      try {
        // Group products by category for efficient API calls
        const categoryMap = {};
        products.forEach(product => {
          const category = product.category || 'luxury jewelry';
          if (!categoryMap[category]) {
            categoryMap[category] = [];
          }
          categoryMap[category].push(product);
        });

        // Fetch images for each category
        const productsWithImagesData = [];
        
        for (const [category, categoryProducts] of Object.entries(categoryMap)) {
          try {
            // Fetch fresh images from gallery API with timestamp for randomization
            const response = await axios.get(
              `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/gallery/images`,
              {
                params: { 
                  query: `${category.toLowerCase()} jewelry`,
                  count: categoryProducts.length,
                  timestamp: Date.now() // Force fresh images each time
                }
              }
            );
            
            if (response.data.success && response.data.images.length > 0) {
              // Assign images to products in this category
              categoryProducts.forEach((product, index) => {
                const imageData = response.data.images[index % response.data.images.length];
                productsWithImagesData.push({
                  ...product,
                  image: imageData.url,
                  images: [imageData.url]
                });
              });
            } else {
              // Fallback to original products
              productsWithImagesData.push(...categoryProducts);
            }
          } catch (error) {
            console.error(`Error fetching images for category ${category}:`, error);
            // Fallback to original products on error
            productsWithImagesData.push(...categoryProducts);
          }
        }
        
        setProductsWithImages(productsWithImagesData);
      } catch (error) {
        console.error('Error fetching product images:', error);
        setProductsWithImages(products);
      } finally {
        setLoadingImages(false);
      }
    };

    fetchAllProductImages();
  }, [products]);

  const categories = ['Rings', 'Necklaces', 'Earrings', 'Bracelets'];
  const materials = ['Gold', 'Silver', 'Platinum', 'Diamond', 'Gemstone'];

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      material: '',
      minPrice: '',
      maxPrice: '',
      search: ''
    });
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-playfair font-bold mb-4 text-gray-900 dark:text-white">
            Explore Our Collection
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 font-cormorant font-medium">
            Discover timeless elegance in every piece
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/4"
          >
            <div className="card-luxury p-6 sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-playfair font-bold text-rose-gold">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-500 hover:text-rose-gold transition-colors"
                >
                  Clear All
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Search jewelry..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="w-full px-4 py-2 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold"
                />
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Category</label>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={filters.category === cat}
                        onChange={() => handleFilterChange('category', cat)}
                        className="mr-2 accent-rose-gold"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Material */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Material</label>
                <div className="space-y-2">
                  {materials.map(mat => (
                    <label key={mat} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="material"
                        checked={filters.material === mat}
                        onChange={() => handleFilterChange('material', mat)}
                        className="mr-2 accent-rose-gold"
                      />
                      <span>{mat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Price Range (₹)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="w-1/2 px-3 py-2 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="w-1/2 px-3 py-2 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-gray-600 dark:text-gray-400">
                {products.length} products found
              </p>
              {loadingImages && (
                <span className="text-sm text-rose-600 dark:text-rose-400 font-medium animate-pulse flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-rose-gold border-t-transparent rounded-full animate-spin"></div>
                  Loading fresh images from Unsplash API...
                </span>
              )}
            </div>

            {loading ? (
              <Loader />
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-2xl text-gray-500 font-cormorant">No products found</p>
                <button onClick={clearFilters} className="btn-luxury mt-6">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {(productsWithImages.length > 0 ? productsWithImages : products).map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
