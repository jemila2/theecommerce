import React, { useState } from 'react';
import { useCart } from '../Context';
import image6 from "./image/product-1.jpg";
import image7 from "./image/product-2.jpg";
import image8 from "./image/product-3.jpg";
import image9 from "./image/product-4.jpg";
import image10 from "./image/pro-5.jpg";
import image11 from "./image/product-6.jpg";

const Shop = () => {
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState('name');
  const [filterCategory, setFilterCategory] = useState('all');

  // Define products with more details
  const products = [
    {
      id: 1,
      name: "BELL PEPPER",
      price: 80.00,
      originalPrice: 120.00,
      image: image6,
      description: "Fresh organic bell pepper",
      category: "vegetables",
      rating: 4.5,
      inStock: true
    },
    {
      id: 2,
      name: "STRAWBERRY",
      price: 120.00,
      originalPrice: null,
      image: image7,
      description: "Sweet fresh strawberries",
      category: "fruits",
      rating: 4.8,
      inStock: true
    },
    {
      id: 3,
      name: "GREEN BEANS",
      price: 120.00,
      originalPrice: null,
      image: image8,
      description: "Crisp green beans",
      category: "vegetables",
      rating: 4.3,
      inStock: true
    },
    {
      id: 4,
      name: "PURPLE CABBAGE",
      price: 120.00,
      originalPrice: null,
      image: image9,
      description: "Fresh purple cabbage",
      category: "vegetables",
      rating: 4.2,
      inStock: true
    },
    {
      id: 5,
      name: "TOMATO",
      price: 120.00,
      originalPrice: null,
      image: image10,
      description: "Organic ripe tomatoes",
      category: "vegetables",
      rating: 4.6,
      inStock: true
    },
    {
      id: 6,
      name: "BROCCOLI",
      price: 120.00,
      originalPrice: null,
      image: image11,
      description: "Fresh broccoli florets",
      category: "vegetables",
      rating: 4.4,
      inStock: true
    }
  ];

  // Filter and sort products
  const filteredProducts = products
    .filter(product => filterCategory === 'all' || product.category === filterCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Shop Header */}
      <div className="container mx-auto px-4 mb-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Shop</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover fresh, organic products delivered straight from our farms to your doorstep
          </p>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-white p-4 rounded-lg shadow-sm">
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select 
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-lime-500"
              >
                <option value="all">All Categories</option>
                <option value="vegetables">Vegetables</option>
                <option value="fruits">Fruits</option>
                <option value="organic">Organic</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-lime-500"
              >
                <option value="name">Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                />
                {product.originalPrice && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-sm font-semibold">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-lime-500 text-white px-2 py-1 rounded-full text-sm">
                  ⭐ {product.rating}
                </div>
              </div>

              {/* Product Details */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                  <span className="bg-lime-100 text-lime-800 text-xs px-2 py-1 rounded-full capitalize">
                    {product.category}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-lime-600">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <span className={`text-sm ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button 
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                  className={`w-full py-2 px-4 rounded-md font-semibold transition duration-200 ${
                    product.inStock 
                      ? 'bg-lime-500 text-white hover:bg-lime-600' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Products Message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🍃</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your filters to see more products.</p>
            <button 
              onClick={() => setFilterCategory('all')}
              className="mt-4 bg-lime-500 text-white px-6 py-2 rounded-md hover:bg-lime-600 transition duration-200"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Shop Features */}
      <div className="bg-lime-50 py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-lime-500 text-3xl mb-4">🚚</div>
              <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
              <p className="text-gray-600">Free delivery on orders over $100</p>
            </div>
            <div className="text-center">
              <div className="text-lime-500 text-3xl mb-4">🌱</div>
              <h3 className="font-semibold text-lg mb-2">100% Organic</h3>
              <p className="text-gray-600">Fresh from our organic farms</p>
            </div>
            <div className="text-center">
              <div className="text-lime-500 text-3xl mb-4">💚</div>
              <h3 className="font-semibold text-lg mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">30-day money back guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;