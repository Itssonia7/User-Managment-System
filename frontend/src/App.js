import React, { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import Profile from './components/Profile'; // 👈 Make sure you created Profile.js in components!

function App() {
  // Initialize token from localStorage so the user stays logged in on refresh
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('login'); 

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setView('login');
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px'
    }}>
      {!token ? (
        // --- LOGGED OUT VIEW ---
        <div className="d-flex flex-column align-items-center">
          {view === 'login' ? <Login setToken={setToken} /> : <Register />}
          
          <button 
            className="btn btn-link text-white mt-3 text-decoration-none" 
            onClick={() => setView(view === 'login' ? 'register' : 'login')}
          >
            {view === 'login' ? "Don't have an account? Register" : "Already have an account? Login"}
          </button>
        </div>
      ) : (
        // --- LOGGED IN VIEW ---
        <div className="d-flex flex-column align-items-center">
          <Profile token={token} />
          
          <button 
            className="btn btn-outline-light mt-4 rounded-pill px-4 shadow-sm" 
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default App;