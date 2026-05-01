import { useState } from 'react';
import { useEffect } from 'react';
import './App.css';
import React from 'react';
import {BrowserRouter, Routes, Route, HashRouter} from "react-router-dom";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Nav from './components/Nav';
import Footer from './components/Footer';
import About from './components/About';
import Product from './components/Product';
import Login from './components/Login';
import Home from './components/Home';


function App () {
  useEffect(
    () => {
      AOS.init ({
        duration:1200,
        once: false,
        easing: "ease-in-out",
      })
    } , []
  );
  return (
<HashRouter>
  <Nav />
  <Routes>
      <Route path='/' element={< Home />} />
      <Route path='/about' element={< About />} />
      <Route path='/product' element={< Product />} />
      <Route path='/login' element={< Login />} />
  </Routes>
  <Footer />
</HashRouter>
  )
}

export default App;


