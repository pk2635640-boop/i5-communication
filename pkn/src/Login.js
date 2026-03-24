// import React from 'react';
import './Auth.css';

// export default function Login() {
//   return (
//     <div style={{
//       maxWidth: "400px",
//       margin: "4rem auto",
//       padding: "2rem",
//       background: "#fff",
//       borderRadius: "12px",
//       boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
//     }}>
//       <h1 style={{textAlign:"center", marginBottom:"2rem"}}>Login</h1>
//       <form className="space-y-4">
//         <div>
//           <label>Email:</label><br/>
//           <input type="email" style={{width:"100%",padding:"0.5rem",marginTop:"0.25rem"}}/>
//         </div>
//         <div>
//           <label>Password:</label><br/>
//           <input type="password" style={{width:"100%",padding:"0.5rem",marginTop:"0.25rem"}}/>
//         </div>
//         <button type="submit" className="quote-button" style={{marginTop:"1rem"}}>
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// export default function Login() {
//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>Login</h1>
//         <form className="auth-form">
//           <div>
//             <label>Email</label>
//             <input type="email" placeholder="you@example.com" />
//           </div>
//           <div>
//             <label>Password</label>
//             <input type="password" placeholder="••••••••" />
//           </div>
//           <button type="submit" className="auth-btn">Login</button>
//         </form>
//         <div className="auth-footer">
//           Don't have an account? <a href="/signup">Sign up</a>
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Login() {
//   const navigate = useNavigate();           // ✅ hook for navigation
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   function handleSubmit(e) {
//     e.preventDefault();

//     // 👉 Here you would normally check the credentials
//     // with an API call. For now we just simulate success:
//     if (email && password) {
//       // ✅ Store token or flag in localStorage
//       localStorage.setItem('authToken', 'some-jwt-token');

//       // ✅ Redirect to Home (or any protected page)
//       navigate('/');
//     } else {
//       alert('Please enter email & password');
//     }
//   }

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>Login</h1>
//         <form className="auth-form" onSubmit={handleSubmit}>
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
//               placeholder="••••••••"
//               value={password}
//               onChange={e => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" className="auth-btn">Login</button>
//         </form>

//         <div className="auth-footer">
//           Don't have an account? <a href="/signup">Sign up</a>
//         </div>
//       </div>
//     </div>
//   );
// }







// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   function handleSubmit(e) {
//     e.preventDefault();

//     // read user data from localStorage
//     const savedUser = JSON.parse(localStorage.getItem('registeredUser'));

//     if (!savedUser) {
//       alert('No user registered. Please sign up first.');
//       return;
//     }

//     if (email === savedUser.email && password === savedUser.password) {
//       // credentials match → set auth token
//       localStorage.setItem('authToken', 'some-jwt-token');
//       navigate('/');
//     } else {
//       alert('Invalid email or password.');
//     }
//   }

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>Login</h1>
//         <form className="auth-form" onSubmit={handleSubmit}>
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
//               placeholder="••••••••"
//               value={password}
//               onChange={e => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" className="auth-btn">Login</button>
//         </form>
//         <div className="auth-footer">
//           Don't have an account? <a href="/signup">Sign up</a>
//         </div>
//       </div>
//     </div>
//   );
// }



// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Auth.css';

// export default function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState(''); // ✅ state for error messages

//   function handleSubmit(e) {
//     e.preventDefault();

//     const savedUser = JSON.parse(localStorage.getItem('registeredUser'));

//     if (!savedUser) {
//       setError('No user found! Please sign up first.');
//       return;
//     }

//     if (email === savedUser.email && password === savedUser.password) {
//       localStorage.setItem('authToken', 'some-jwt-token');
//       navigate('/');
//     } else {
//       setError('Invalid email or password. Please try again.');
//     }
//   }

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>Login</h1>

//         {/* ✅ Error message box */}
//         {error && <div className="error-box">{error}</div>}

//         <form className="auth-form" onSubmit={handleSubmit}>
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
//               placeholder="••••••••"
//               value={password}
//               onChange={e => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           <button type="submit" className="auth-btn">Login</button>
//         </form>

//         <div className="auth-footer">
//           Don't have an account? <a href="/signup">Sign up</a>
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Auth.css';

// export default function Login() {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');

//   async function handleLogin(e) {
//     e.preventDefault();
//     setError(''); // reset error

//     try {
//       const response = await fetch('http://localhost:5000/login', {  // backend URL
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         // backend returns status 400 or 401
//         setError(data.message || 'Login failed!');
//       } else {
//         // login successful → save JWT token
//         localStorage.setItem('authToken', data.token);
//         localStorage.setItem('userName', data.name); // optional
//         navigate('/'); // redirect to Home page
//       }
//     } catch (err) {
//       setError('Server error. Please try again later.');
//     }
//   }

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>Login</h1>

//         {/* Error message */}
//         {error && <div className="error-box">{error}</div>}

//         <form className="auth-form" onSubmit={handleLogin}>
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
//               placeholder="••••••••"
//               value={password}
//               onChange={e => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button type="submit" className="auth-btn">Login</button>
//         </form>

//         <div className="auth-footer">
//           Don't have an account? <a href="/signup">Sign up</a>
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin(e) {
    e.preventDefault();
    setError(''); // reset error message

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        // Show error from backend
        setError(data.message || 'Login failed!');
      } else {
        // Successful login: save token
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userName', data.name); // optional: display user name
        navigate('/'); // redirect to Home
      }
    } catch (err) {
      setError('Server error. Please try again later.');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Login</h1>

        {/* Error box */}
        {error && <div className="error-box">{error}</div>}

        <form className="auth-form" onSubmit={handleLogin}>
          <div>
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <a href="/signup">Sign up</a>
        </div>
      </div>
    </div>
  );
}
