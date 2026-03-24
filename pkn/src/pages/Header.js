import React from 'react';
import { useNavigate } from 'react-router-dom';   // ✅ import hook
import logo from "./Images/PKN_LOGO.png";

const Header = () => {
  const navigate = useNavigate();               // ✅ initialize

  const handleCreateQuote = () => {
    navigate('/create-quote');                  // ✅ navigate to page
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="header-nav">
          <div className="logo">
            <img className="logo" src={logo} alt="PKN Logo"/>
            <span className='logo-heading'>PKN Link Networks</span>
          </div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <button className="quote-button" onClick={handleCreateQuote}>
              Create Quote
            </button>
             <a href="/login">Login</a>
          <a href="/signup">Signup</a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
