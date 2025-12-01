
import React from 'react'
import './index.css'
import Nav from "./components/Nav";
import Hero from './components/Hero';
import Card from './components/Card';
import "./index.css";
import Login from './components/Login';
import Weather from './components/Weather';
import Movie from './components/Movie';
import Ecommerse from './components/Ecommerse';
function App() {
  return (
   <>
       <Nav /> 
      <Hero />
      <Card />
      <Ecommerse />
      
      <Weather />
      <Movie />
      <Login /> 
     
    </>
  )
}

export default App
