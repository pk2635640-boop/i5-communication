// import React from 'react';
// import logo from "./Images/PKN_LOGO.png"
// import { Link } from 'react-router-dom';

// const PknLogo = () => (
//     <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <rect width="40" height="40" rx="8" fill="#34D399"/>
//         <path d="M12 28V12H18.4C20.55 12 22.1667 12.5833 23.25 13.75C24.3333 14.9167 24.875 16.5 24.875 18.5C24.875 20.5 24.3333 22.0833 23.25 23.25C22.1667 24.4167 20.55 25 18.4 25H15.5V28H12ZM15.5 22H18.125C19.25 22 20.0833 21.6667 20.625 21C21.1667 20.3333 21.4375 19.5 21.4375 18.5C21.4375 17.5 21.1667 16.6667 20.625 16C20.0833 15.3333 19.25 15 18.125 15H15.5V22Z" fill="#0A2540"/>
//     </svg>
// );

// const Header = () => {
//   return (
//     <header className="header">
//       <div className="container">
//         <nav className="header-nav">
//           <div className="logo">
//             <img className="logo" src={logo}/>
//             <span className='logo-heading'>PKN Link Networks</span>
//           </div>
//           <div className="nav-links">
//             <a href="#home">Home</a>
//             <button className="quote-button">Create Quote</button>
//             <Link to="/create-quote" className="quote-button">Create Quote</Link>
//           </div>
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Header;




// import React from 'react';
// import "./App.css";

// import { useNavigate } from 'react-router-dom';
// import logo from "./Images/PKN_LOGO.png";

// export default function Header() {
//   const navigate = useNavigate();

//   return (
//     <>
//    <header className="header">
//   <div className="container">
//     {/* logo group */}
//     <div className="logo-group">
//       <img src={logo} alt="PKN Logo" className="logo-img"/>
//       <span className="logo-heading">PKN Link Networks</span>
//     </div>

//     {/* navigation
//     <nav className="nav-links">
//       <a href="/">Home</a>
//       <button className="quote-button" onClick={() => navigate('/create-quote')}>
//         Create Quote
//       </button>
//     </nav> */}
//     <nav className="nav-links">
//           <a href="/">Home</a>
//           <button className="quote-button" onClick={() => navigate('/create-quote')}>
//             Create Quote
//           </button>
//           <a href="/login">Login</a>
//           <a href="/signup">Signup</a>
//         </nav>
//   </div>
// </header>
//     </>
//   );

// }




// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import logo from "./Images/PKN_LOGO.png";
// import "./App.css";

// export default function Header() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('authToken');   // ✅ remove token
//     navigate('/login');                     // ✅ redirect to login
//   };

//   return (
//     <header className="header">
//       <div className="container">
//         {/* logo group */}
//         <div className="logo-group">
//           <img src={logo} alt="PKN Logo" className="logo-img"/>
//           <span className="logo-heading">PKN Link Networks</span>
//         </div>

//         {/* navigation */}
//         <nav className="nav-links">
//           <a href="/">Home</a>
//           <button className="quote-button" onClick={() => navigate('/create-quote')}>
//             Create Quote
//           </button>
//           <button className="logout-button" onClick={handleLogout}>
//             Logout
//           </button>
//         </nav>
//       </div>
//     </header>
//   );
// }




import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './Images/PKN_LOGO.png';

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="logo-group">
        <img src={logo} alt="PKN Logo" className="logo-img"/>
        <span className="logo-heading">PKN Link Networks</span>
      </div>
      <nav className="nav-links">
        <a href="/">Home</a>
        <button className="quote-button" onClick={() => navigate('/create-quote')}>Create Quote</button>
        <button className="logout-button" onClick={handleLogout}>Logout</button>
      </nav>
    </header>
  );
}
