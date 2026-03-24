// // src/ProtectedRoute.js
// import React from 'react';
// import { Navigate } from 'react-router-dom';

// export default function ProtectedRoute({ children }) {
//   const isLoggedIn = !!localStorage.getItem('authToken'); // or your own check

//   if (!isLoggedIn) {
//     // user not logged in → redirect to login page
//     return <Navigate to="/login" replace />;
//   }

//   return children; // user logged in → show the requested page
// }



// src/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const isLoggedIn = !!localStorage.getItem('authToken');

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
