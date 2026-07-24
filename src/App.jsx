import { Routes, Route } from "react-router-dom";
import { useState } from 'react'
import "./styles/global.css";
import CTA from "./components/CTA";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Product from "./pages/Product";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      {/* Landing Website */}
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <CTA />
            <Footer />
          </>
        }
      />

      <Route
        path="/product"
        element={
          <>
            <Navbar />
            <Product />
            <CTA />
            <Footer />
          </>
        }
      />

      <Route
        path="/pricing"
        element={
          <>
            <Navbar />
            <Pricing />
            <CTA />
            <Footer />
          </>
        }
      />

      <Route
        path="/contact"
        element={
          <>
            <Navbar />
            <Contact />
            <CTA />
            <Footer />
          </>
        }
      />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App
