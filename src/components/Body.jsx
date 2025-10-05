import React, { useState } from 'react';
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
import { useCart } from '../Context';
import Cart from './Cart';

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
    <div>
      {/* Cart indicator */}
      <div 
        className="fixed top-4 right-4 bg-lime-500 text-white px-3 py-1 rounded-full z-50 cursor-pointer"
        onClick={() => setIsCartOpen(true)}
      >
        Cart: {getCartItemsCount()} items
      </div>

      <div className="grid grid-cols-4 gap-4 p-4 justify-center items-center p-20 pl-40">
        <div>
          <div className="flex bg-purple-300 w-30 h-30 rounded-full justify-center items-center">
            <div className="bg-purple-300 w-23 h-23 rounded-full flex justify-center items-center text-white p-5 border-[1px] border-gray-100">
              <img src={imag} alt="" />
            </div>
          </div>
          <div className="text-5x1 ml-3 mt-2">FREE SHIPPING</div>
          <div className="text-sm mt-2 font-sm text-gray-600">ON ORDER OVER $100</div>
        </div>

        <div>
          <div className="flex bg-yellow-600 w-30 h-30 rounded-full justify-center items-center">
            <div className="bg-yellow-600 w-23 h-23 rounded-full flex justify-center items-center text-white p-5 border-[1px] border-gray-100">
              <img src={imag} alt="" />
            </div>
          </div>
          <div className="text-5x1 ml-3 mt-2">ALWAYS FRESH</div>
          <div className="text-sm mt-2 font-sm text-gray-600 mr-2">PRODUCT WELL PACKAGE</div>
        </div>

        <div>
          <div className="flex bg-blue-300 w-30 h-30 rounded-full justify-center items-center">
            <div className="bg-blue-300 w-23 h-23 rounded-full flex justify-center items-center text-white p-5 border-[1px] border-gray-100">
              <img src={imag} alt="" />
            </div>
          </div>
          <div className="text-5x1 mt-2">SUPERIOR QUALITY</div>
          <div className="text-sm mt-2 font-sm text-gray-600">QUALITY PRODUCTS</div>
        </div>

        <div>
          <div className="flex bg-orange-300 w-30 h-30 rounded-full justify-center items-center">
            <div className="bg-orange-300 w-23 h-23 rounded-full flex justify-center items-center text-white p-5 border-[1px] border-gray-100">
              <img src={imag} alt="" />
            </div>
          </div>
          <div className="text-5x1 ml-5 mt-2">SUPPORT</div>
          <div className="text-sm mt-2 ml-3 font-sm text-gray-600">24/7 SUPPORT</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 pl-20 pr-20">
        <div className="bg-blue-500 h-70 w-33%">
          <img src={image} alt="" />
          <div className="mb-10">Fruits</div>
        </div>
        <div className="bg-white h-40 w-33%">
          <div className="text-3xl font-semibold text-lime-500 ml-20">Vegetables</div>
          <div className="text-gray-700 text-3x1 p-5 ml-10">Protect the health of every home</div>
          <button className="ml-30 px-2 py-2 bg-lime-500 text-white rounded-lg hover:bg-white hover:text-lime-500 transition duration-50">
            View Details
          </button>
          <img className="h-110 w-full" src={image3} alt="" />
        </div>
        <div className="bg-blue-500 h-70 w-33%">
          <img className="h-70 w-33%" src={image2} alt="" />
        </div>
        <div className="bg-blue-500 h-70 w-33%">
          <img className="h-70 w-33%" src={image4} alt="" />
        </div>
        <div className="h-10 w-33%"></div>
        <div className="bg-blue-500 h-70 w-33%">
          <img className="h-70 w-33%" src={image5} alt="" />
        </div>
      </div>

      <div className="bg-white h-50 w-33% p-10">
        <div className="text-1x1/2 font-semibold text-lime-500 ml-117">Featured Products</div>
        <div className="text-black text-4xl font-bold ml-107">Our Products</div>
        <div className="text-gray-700 text-3x1 p-5 ml-50">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</div>
      </div>

      {/* Updated Products Section with Add to Cart */}
      <div className="grid grid-cols-4 gap-4 pl-20 pr-20">
        {products.map(product => (
          <div key={product.id} className="border-[2px] border-gray-200 relative">
            <img className="h-70 w-full" src={product.image} alt={product.name} />
            <div className="p-4">
              <div className="font-semibold">{product.name}</div>
              <div className="flex gap-2">
                {product.originalPrice && (
                  <div className="text-gray-500 line-through">${product.originalPrice.toFixed(2)}</div>
                )}
                <div className="text-lime-500">${product.price.toFixed(2)}</div>
              </div>
            </div>
            <button 
              onClick={() => handleAddToCart(product)}
              className="absolute bottom-2 right-2 bg-lime-500 text-white px-3 py-1 rounded hover:bg-lime-600 transition duration-200"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white h-50 w-33% p-15">
        <div className="text-1x1/2 font-semibold text-lime-500 ml-140 mb-4">Testimony</div>
        <div className="text-black text-5xl font-bold ml-70 mb-5">Our satisfied customer says</div>
        <div className="text-gray-700 text-4x1 p-1 ml-80">Far far away, behind the word mountains, far from the countries Vokalia and</div>
        <div className="text-gray-700 text-4x1 p-1 ml-90">Consonantia, there live the blind texts. Separated they live in</div>
      </div>

      <div className="flex justify-center items-center pr-10 w-full mt-15">
        <div className="grid grid-cols-3 gap-60 p-20">
          <div>
            <img className="w-25 h-25 rounded-full ml-15" src={image14} alt="" />
            <div className="w-70 text-center mr-10 mt-10 border-l-1 border-gray-500 pl-2 border-r-1 border-gray-500 pl-2">
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.
            </div>
          </div>
          <div>
            <img className="w-25 h-25 rounded-full ml-15" src={image15} alt="" />
            <div className="w-70 text-center mr-10 mt-10 border-l-1 border-gray-500 pl-2 border-r-1 border-gray-500 pl-2">
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.
            </div>
          </div>
          <div>
            <img className="w-25 h-25 rounded-full ml-15" src={image16} alt="" />
            <div className="w-70 text-center mr-10 mt-10 border-l-1 border-gray-500 pl-2">
              Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-20 p-20">
        <div className="t">
          <img src={image17} alt="" />
        </div>
        <div className="t">
          <img src={image18} alt="" />
        </div>
        <div className="t">
          <img src={image19} alt="" />
        </div>
        <div className="t">
          <img src={image20} alt="" />
        </div>
        <div className="t">
          <img src={image21} alt="" />
        </div>
      </div>

      <div className="grid grid-cols-2 bg-yellow-50 p-15">
        <div>
          <div className="text-black text-3xl">Subscribe to our Newsletter</div>
          <div className="text-gray-700 text-3x1 p-1">Get e-mail updates about our latest shops and special offers</div>
        </div>
        <div className="flex items-center gap-2">
          <input 
            type="email" 
            placeholder="Enter email address"
            className="p-3 bg-white border border-gray-300 rounded"
          />
          <button className="p-3 bg-lime-500 text-white rounded hover:bg-lime-600">
            Subscribe
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 bg-white p-20 w-full">
        <div className="w-20%">
          <div className="text-black text-2x1 font-semibold mb-5">Vegefoods</div>
          <div>Far far away, behind the word</div>
          <div>mountains, far from the</div>
          <div>countries Vokalia and</div>
          <div>Consonantia.</div>
          <div className="flex gap-5 mt-7">
            <img className="h-7 w-7" src={imag5} alt="" />
            <img className="h-7 w-7" src={imag4} alt="" />
            <img className="h-7 w-7" src={imag6} alt="" />
          </div>
        </div>

        <div className="w-10%">
          <div className="text-black text-2x1 font-semibold mb-5">Menu</div>
          <div className="text-black text-1xl mt-4">Shop</div>
          <div className="text-black text-1xl mt-4">About</div>
          <div className="text-black text-1xl mt-4">Journal</div>
          <div className="text-black text-1xl mt-4">Contact Us</div>
        </div>

        <div className="w-30%">
          <div className="text-black text-2x1 font-semibold mb-5">Help</div>
          <div className="flex gap-3">
            <div className="text-black">Shipping Information</div>
            <div className="text-black">FAQs</div>
          </div>
          <div className="flex gap-3">
            <div className="text-black text-1xl mt-4">Returns & Exchange</div>
            <div className="text-black text-1xl mt-4">Contact</div>
          </div>
          <div className="text-black text-1xl mt-4">Privacy Policy</div>
        </div>

        <div className="h-27 w-10%">
          <div>
            <div className="text-black text-2xl font-semibold mb-5">Have a Questions?</div>
            <div className="flex gap-5">
              <img className="h-4 w-4" src={imag1} alt="" />
              <div className="text-black text-1xl mt-4">203 frfr St. Moououo</div>
            </div>
            <div className="text-black text-1xl">View, San Francisco,</div>
            <div className="text-black text-1xl">California, Uss</div>
            <div className="flex gap-3">
              <img className="h-4 w-4" src={imag2} alt="" />
              <div className="text-black text-1xl">+2 392 2229 210</div>
            </div>
            <div className="flex gap-3">
              <img className="h-5 w-5" src={imag3} alt="" />
              <div className="text-black text-1xl mt-4">info@yourdomain.com</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full h-30 justify-center items-center">
        <div>Copyright ©2025 All rights reserved | This template is made with </div>
        <img className="h-5 w-5 mt-1" src={imag7} alt="" />
        <div>by jemila</div>
      </div>

      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

export default Body;