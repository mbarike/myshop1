import React, { Component } from 'react';
import '../App.css';

export default class Navbar extends Component {
  render() {
    return (
      <nav className="navbar">
        <h2 className='logo'>LOGO</h2>
        <ul className="nav-links">
          <li><a href="#accueil">Accueil</a></li>
          <li><a href="#propos">Produits</a></li>
          <li><a href="#produits">Contact</a></li>
        </ul>
        
        <div className="nav-buttons">
          {/* On utilise this.props pour accéder à setOUvert et ouvert */}
          <button
            className="btn-outline" onClick={() => this.props.setOUvert(!this.props.ouvert)}
          >
            LOGIN
          </button>
        </div>
      </nav>
    )
  }
}