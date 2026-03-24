
// import './App.css';
// import Header from './Header';
// import Services from './Services';
// import Hero from './Hero';
// import Footer from './Footer';
// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import CreateQuote from './pages/CreateQuote';


// function App() {
//   return (
//     <div className="App">
//       <BrowserRouter>
//       {/* Header is visible on all pages */}
//       <Header />

//       <Routes>
//         <Route path="/" element={<h2 style={{padding:'2rem'}}>Welcome to PKN Link Networks</h2>} />
//         <Route path="/create-quote" element={<CreateQuote />} />
//       </Routes>
//     </BrowserRouter>
        
        
//    <main>
//     <Hero />
//         <Services />

//       <Footer />  
//    </main>
   
        
//     </div>
//   );
// }

// export default App;


// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Header from './Header';
// import Footer from './Footer';
// import Home from './Home';
// import CreateQuote from './pages/CreateQuote';
// import Login from './Login';
// import Signup from './Signup';

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/create-quote" element={<CreateQuote />} />
//           <Route path="/login" element={<Login />} />
//         {/* <Route path="/signup" element={<Signup />} /> */}
//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//       <Footer />
//     </BrowserRouter>
//   );
// }



// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Header from './Header';
// import Footer from './Footer';
// import Home from './Home';
// import CreateQuote from './pages/CreateQuote';
// import Login from './Login';
// import Signup from './Signup';
// import ProtectedRoute from './ProtectedRoute';

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Header />
//       <Routes>
//         {/* Public routes */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* Protected routes */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <Home />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/create-quote"
//           element={
//             <ProtectedRoute>
//               <CreateQuote />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//       <Footer />
//     </BrowserRouter>
//   );
// }







// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Header from './Header';
// import Footer from './Footer';
// import Home from './Home';
// import CreateQuote from './pages/CreateQuote';
// import Login from './Login';
// import Signup from './Signup';
// import ProtectedRoute from './ProtectedRoute';

// export default function App() {
//   const isLoggedIn = !!localStorage.getItem('authToken');

//   return (
//     <BrowserRouter>
//       {/* ✅ Show header/footer only when logged in */}
//       {isLoggedIn && <Header />}
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <Home />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/create-quote"
//           element={
//             <ProtectedRoute>
//               <CreateQuote />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//       {isLoggedIn && <Footer />}
//     </BrowserRouter>
//   );
// }






// import React from 'react';
// import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
// import Header from './Header';
// import Footer from './Footer';
// import Home from './Home';
// import CreateQuote from './pages/CreateQuote';
// import Login from './Login';
// import Signup from './Signup';
// import ProtectedRoute from './ProtectedRoute';

// function Layout() {
//   const isLoggedIn = !!localStorage.getItem('authToken');
//   const location = useLocation();

//   // ✅ pages where we don't want to show header/footer
//   const hideHeaderFooter =
//     location.pathname === '/login' || location.pathname === '/signup';

//   return (
//     <>
//       {isLoggedIn && !hideHeaderFooter && <Header />}
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <Home />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/create-quote"
//           element={
//             <ProtectedRoute>
//               <CreateQuote />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//       {isLoggedIn && !hideHeaderFooter && <Footer />}
//     </>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Layout />
//     </BrowserRouter>
//   );
// }







import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import CreateQuote from './pages/CreateQuote';
import Login from './Login';
import Signup from './Signup';
import ProtectedRoute from './ProtectedRoute';

function Layout() {
  const isLoggedIn = !!localStorage.getItem('authToken');
  const location = useLocation();
  const hideHeaderFooter = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <>
      {isLoggedIn && !hideHeaderFooter && <Header />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/create-quote" element={<ProtectedRoute><CreateQuote /></ProtectedRoute>} />
      </Routes>
      {isLoggedIn && !hideHeaderFooter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
