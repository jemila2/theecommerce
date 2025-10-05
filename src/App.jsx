// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from './Context';
import Header from "./components/Header";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Blog from "./Pages/Blog";
import Hero from "./components/Hero";
import Body from "./components/Body";

function App() {
  return (
    <CartProvider>
      <Router>
        <Header/>  
        <Routes>
          <Route path="/" element={
            <>
              <Hero/>
              <Body/>
            </>
          }/>
          <Route path="/shop" element={<Shop />}/>
          <Route path="/contact-us" element={<Contact />}/>
          <Route path="/about-us" element={<About />}/>
          <Route path="/blog" element={<Blog />}/>
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;