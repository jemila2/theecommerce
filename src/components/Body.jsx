import React, { useState } from 'react';
import { useCart } from '../Context';
import Cart from './Cart';

// Import all your images
import imag from "./imag/bag.png";
import imag1 from "./imag/das.png";
import imag2 from "./imag/mark.png";
import imag3 from "./imag/evelop.png";
import imag4 from "./imag/face.png";
import imag5 from "./imag/twet.png";
import imag6 from "./imag/inster.png";
import imag7 from "./imag/love.png";
import image from "./image/cat1.jpg";
import image2 from "./image/cat2.jpg";
import image3 from "./image/cat3.jpg";
import image4 from "./image/cat4.jpg";
import image5 from "./image/cat5.jpg";
import image6 from "./image/product-1.jpg";
import image7 from "./image/product-2.jpg";
import image8 from "./image/product-3.jpg";
import image9 from "./image/product-4.jpg";
import image10 from "./image/pro-5.jpg";
import image11 from "./image/product-6.jpg";
import image12 from "./image/product-7.jpg";
import image13 from "./image/product-8.jpg";
import image14 from "./image/person_1.jpg";
import image15 from "./image/person_2.jpg";
import image16 from "./image/person_3.jpg";
import image17 from "./image/partner-1.png";
import image18 from "./image/partner-2.png";
import image19 from "./image/partner-3.png";
import image20 from "./image/partner-4.png";
import image21 from "./image/partner-5.png";

const Body = () => {
  const { addToCart, getCartItemsCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Define your products with proper structure
  const products = [
    {
      id: 1,
      name: "BELL PEPPER",
      price: 80.00,
      originalPrice: 120.00,
      image: image6,
      description: "Fresh bell pepper"
    },
    {
      id: 2,
      name: "STRAWBERRY",
      price: 120.00,
      originalPrice: null,
      image: image7,
      description: "Fresh strawberries"
    },
    {
      id: 3,
      name: "GREEN BEANS",
      price: 120.00,
      originalPrice: null,
      image: image8,
      description: "Fresh green beans"
    },
    {
      id: 4,
      name: "PURPLE CABBAGE",
      price: 120.00,
      originalPrice: null,
      image: image9,
      description: "Fresh purple cabbage"
    },
    {
      id: 5,
      name: "TOMATO",
      price: 120.00,
      originalPrice: null,
      image: image10,
      description: "Fresh tomatoes"
    },
    {
      id: 6,
      name: "BROCCOLI",
      price: 120.00,
      originalPrice: null,
      image: image11,
      description: "Fresh broccoli"
    },
    {
      id: 7,
      name: "CARROTS",
      price: 120.00,
      originalPrice: null,
      image: image12,
      description: "Fresh carrots"
    },
    {
      id: 8,
      name: "FRUIT JUICE",
      price: 120.00,
      originalPrice: null,
      image: image13,
      description: "Fresh fruit juice"
    }
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="overflow-x-hidden">
      {/* Cart indicator */}
      <div 
        className="fixed top-4 right-4 bg-lime-500 text-white px-3 py-2 rounded-full z-50 cursor-pointer text-sm md:text-base shadow-lg"
        onClick={() => setIsCartOpen(true)}
      >
        🛒 {getCartItemsCount()} items
      </div>

      {/* Features Section */}
      <section className="py-8 px-4 md:px-8 lg:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Feature 1 */}
          <div className="text-center p-4">
            <div className="flex justify-center mb-4">
              <div className="bg-purple-300 w-20 h-20 rounded-full flex items-center justify-center">
                <img src={imag} alt="Free Shipping" className="w-10 h-10" />
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">FREE SHIPPING</h3>
            <p className="text-gray-600 text-sm">ON ORDER OVER $100</p>
          </div>

          {/* Feature 2 */}
          <div className="text-center p-4">
            <div className="flex justify-center mb-4">
              <div className="bg-yellow-600 w-20 h-20 rounded-full flex items-center justify-center">
                <img src={imag} alt="Always Fresh" className="w-10 h-10" />
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">ALWAYS FRESH</h3>
            <p className="text-gray-600 text-sm">PRODUCT WELL PACKAGE</p>
          </div>

          {/* Feature 3 */}
          <div className="text-center p-4">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-300 w-20 h-20 rounded-full flex items-center justify-center">
                <img src={imag} alt="Superior Quality" className="w-10 h-10" />
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">SUPERIOR QUALITY</h3>
            <p className="text-gray-600 text-sm">QUALITY PRODUCTS</p>
          </div>

          {/* Feature 4 */}
          <div className="text-center p-4">
            <div className="flex justify-center mb-4">
              <div className="bg-orange-300 w-20 h-20 rounded-full flex items-center justify-center">
                <img src={imag} alt="Support" className="w-10 h-10" />
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">SUPPORT</h3>
            <p className="text-gray-600 text-sm">24/7 SUPPORT</p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-8 px-4 md:px-8 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="relative rounded-lg overflow-hidden group">
            <img src={image} alt="Fruits" className="w-full h-48 md:h-64 object-cover transition-transform group-hover:scale-105" />
            <div className="absolute bottom-4 left-4 text-white font-semibold text-lg">Fruits</div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-lime-500 mb-4">Vegetables</h3>
              <p className="text-gray-700 mb-6">Protect the health of every home</p>
              <button className="px-6 py-2 bg-lime-500 text-white rounded-lg hover:bg-lime-600 transition duration-300">
                View Details
              </button>
            </div>
            <img src={image3} alt="Vegetables" className="w-full h-32 md:h-40 object-cover mt-4 rounded" />
          </div>
          
          <div className="relative rounded-lg overflow-hidden group">
            <img src={image2} alt="Category" className="w-full h-48 md:h-64 object-cover transition-transform group-hover:scale-105" />
          </div>
          
          <div className="relative rounded-lg overflow-hidden group">
            <img src={image4} alt="Category" className="w-full h-48 md:h-64 object-cover transition-transform group-hover:scale-105" />
          </div>
          
          <div className="md:col-span-2 lg:col-span-1 relative rounded-lg overflow-hidden group">
            <img src={image5} alt="Category" className="w-full h-48 md:h-64 object-cover transition-transform group-hover:scale-105" />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 px-4 md:px-8 lg:px-20 bg-gray-50">
        <div className="text-center mb-12">
          <p className="text-lime-500 font-semibold mb-2">Featured Products</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <button 
                  onClick={() => handleAddToCart(product)}
                  className="absolute bottom-3 right-3 bg-lime-500 text-white px-3 py-2 rounded-lg hover:bg-lime-600 transition duration-200 text-sm"
                >
                  Add to Cart
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <div className="flex items-center gap-2">
                  {product.originalPrice && (
                    <span className="text-gray-500 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
                  )}
                  <span className="text-lime-500 font-bold">${product.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 px-4 md:px-8 lg:px-20">
        <div className="text-center mb-12">
          <p className="text-lime-500 font-semibold mb-2">Testimony</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our satisfied customer says</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[image14, image15, image16].map((img, index) => (
            <div key={index} className="text-center">
              <img 
                src={img} 
                alt={`Customer ${index + 1}`} 
                className="w-20 h-20 rounded-full mx-auto mb-6 object-cover"
              />
              <p className="text-gray-600 italic">
                "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts."
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 px-4 md:px-8 lg:px-20 bg-gray-50">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {[image17, image18, image19, image20, image21].map((partner, index) => (
            <div key={index} className="flex justify-center">
              <img 
                src={partner} 
                alt={`Partner ${index + 1}`} 
                className="h-12 md:h-16 object-contain grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 px-4 md:px-8 lg:px-20 bg-yellow-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Subscribe to our Newsletter</h3>
              <p className="text-gray-600">Get e-mail updates about our latest shops and special offers</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
              />
              <button className="bg-lime-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-lime-600 transition duration-200 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 px-4 md:px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Vegefoods</h4>
              <p className="text-gray-600 mb-4">
                Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.
              </p>
              <div className="flex gap-4">
                <img src={imag5} alt="Social" className="h-6 w-6 cursor-pointer hover:opacity-70" />
                <img src={imag4} alt="Social" className="h-6 w-6 cursor-pointer hover:opacity-70" />
                <img src={imag6} alt="Social" className="h-6 w-6 cursor-pointer hover:opacity-70" />
              </div>
            </div>

            {/* Menu */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Menu</h4>
              <ul className="space-y-2">
                {['Shop', 'About', 'Journal', 'Contact Us'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-600 hover:text-lime-500 transition duration-200">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Help</h4>
              <div className="space-y-2">
                <div className="text-gray-600">Shipping Information</div>
                <div className="text-gray-600">Returns & Exchange</div>
                <div className="text-gray-600">Privacy Policy</div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Have a Questions?</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <img src={imag1} alt="Address" className="h-4 w-4 mt-1" />
                  <div className="text-gray-600 text-sm">
                    203 Fake St. Mountain View, San Francisco, California, USA
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <img src={imag2} alt="Phone" className="h-4 w-4" />
                  <div className="text-gray-600 text-sm">+2 392 3929 210</div>
                </div>
                <div className="flex items-center gap-3">
                  <img src={imag3} alt="Email" className="h-5 w-5" />
                  <div className="text-gray-600 text-sm">info@yourdomain.com</div>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-gray-600">
              <span>Copyright ©2025 All rights reserved | This template is made with</span>
              <img src={imag7} alt="Love" className="h-5 w-5 mx-1" />
              <span>by jemila</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

export default Body;
