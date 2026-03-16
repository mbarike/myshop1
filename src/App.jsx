import React, { useState } from 'react';
import Navbar from './composant/Navbar';
import Footer from './composant/Footer';
import Produits from './composant/Produits'; 
import Hero from './composant/Hero';
import Section2 from './composant/Section2';
import Section1 from './composant/Section1';
import Utilisateurs from './composant/utilisateurs';
import About from './composant/About';


import './App.css';


function App() {
  const [ouvert, setOuvert] = useState(false)

  return (
  
    <div className='app'>
      <Navbar  setOUvert={setOuvert} ouvert={ouvert}/>
      {ouvert ?(<About/>): ""}

      <main className="main">
        <Hero />
        <Produits />  
        <Section2 />
        <Section1 />
        <Utilisateurs /> 
       
      </main>
      <Footer />
    </div>
  
  );
}

export default App;