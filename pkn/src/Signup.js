// src/Signup.js
// import React from 'react';
import './Auth.css';

// export default function Signup() {
//   return (
//     <div style={{
//       maxWidth: "400px",
//       margin: "4rem auto",
//       padding: "2rem",
//       background: "#fff",
//       borderRadius: "12px",
//       boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
//     }}>
//       <h1 style={{textAlign:"center", marginBottom:"2rem"}}>Signup</h1>
//       <form className="space-y-4">
//         <div>
//           <label>Name:</label><br/>
//           <input type="text" style={{width:"100%",padding:"0.5rem",marginTop:"0.25rem"}}/>
//         </div>
//         <div>
//           <label>Email:</label><br/>
//           <input type="email" style={{width:"100%",padding:"0.5rem",marginTop:"0.25rem"}}/>
//         </div>
//         <div>
//           <label>Password:</label><br/>
//           <input type="password" style={{width:"100%",padding:"0.5rem",marginTop:"0.25rem"}}/>
//         </div>
//         <button type="submit" className="quote-button" style={{marginTop:"1rem"}}>
//           Signup
//         </button>
//       </form>
//     </div>
//   );
// }


// import React from 'react';
// import './Auth.css';  // same CSS used for Login

// export default function Signup() {
//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>Sign Up</h1>

//         <form className="auth-form">
//           <div>
//             <label>Name</label>
//             <input type="text" placeholder="Your full name" />
//           </div>

//           <div>
//             <label>Email</label>
//             <input type="email" placeholder="you@example.com" />
//           </div>

//           <div>
//             <label>Password</label>
//             <input type="password" placeholder="Create a password" />
//           </div>

//           <button type="submit" className="auth-btn">
//             Sign Up
//           </button>
//         </form>

//         <div className="auth-footer">
//           Already have an account? <a href="/login">Log in</a>
//         </div>
//       </div>
//     </div>
//   );
// }





// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Auth.css';

// export default function Signup() {
//   const navigate = useNavigate();

//   // track form inputs
//   const [name, setName]       = useState('');
//   const [email, setEmail]     = useState('');
//   const [password, setPassword] = useState('');

//   function handleSignup(e) {
//     e.preventDefault();

//     // very basic check
//     if (!name || !email || !password) {
//       alert('Please fill in all fields.');
//       return;
//     }

//     // 👉 store the user info for demo only
//     const user = { name, email, password };
//     localStorage.setItem('registeredUser', JSON.stringify(user));

//     alert('Signup successful! Please log in.');
//     navigate('/login');   // redirect to login page
//   }

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>Sign Up</h1>

//         <form className="auth-form" onSubmit={handleSignup}>
//           <div>
//             <label>Name</label>
//             <input
//               type="text"
//               placeholder="Your full name"
//               value={name}
//               onChange={e => setName(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <label>Email</label>
//             <input
//               type="email"
//               placeholder="you@example.com"
//               value={email}
//               onChange={e => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <label>Password</label>
//             <input
//               type="password"
//               placeholder="Create a password"
//               value={password}
//               onChange={e => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button type="submit" className="auth-btn">
//             Sign Up
//           </button>
//         </form>

//         <div className="auth-footer">
//           Already have an account? <a href="/login">Log in</a>
//         </div>
//       </div>
//     </div>
//   );
// }



// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Auth.css';

// export default function Signup() {
//   const navigate = useNavigate();
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   async function handleSignup(e) {
//     e.preventDefault();
//     setError('');
//     setSuccess('');

//     try {
//       const response = await fetch('http://localhost:5000/signup', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ name, email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message || 'Signup failed!');
//       } else {
//         setSuccess(data.message || 'Signup successful!');
//         setTimeout(() => navigate('/login'), 1500); // redirect after 1.5s
//       }
//     } catch (err) {
//       setError('Server error. Please try again later.');
//     }
//   }

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>Sign Up</h1>

//         {error && <div className="error-box">{error}</div>}
//         {success && <div className="success-box">{success}</div>}

//         <form className="auth-form" onSubmit={handleSignup}>
//           <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
//           <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
//           <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
//           <button type="submit" className="auth-btn">Sign Up</button>
//         </form>
//       </div>
//     </div>
//   );
// }



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleSignup(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {  // ✅ Correct URL
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();
      console.log('Signup response:', data);

      if (!response.ok) {
        setError(data.message || 'Signup failed!');
      } else {
        setSuccess(data.message || 'Signup successful!');
        setTimeout(() => navigate('/login'), 1500); // redirect after 1.5s
      }
    } catch (err) {
      console.error(err);
      setError('Server error. Please try again later.');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Sign Up</h1>

        {error && <div className="error-box">{error}</div>}
        {success && <div className="success-box">{success}</div>}

        <form className="auth-form" onSubmit={handleSignup}>
          <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="auth-btn">Sign Up</button>
        </form>
      </div>
    </div>
  );
}
