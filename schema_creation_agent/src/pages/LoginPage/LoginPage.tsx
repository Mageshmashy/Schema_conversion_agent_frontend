import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { LoginPageProps } from '../../../types';
import './LoginPage.css';

const LoginPage: React.FC<LoginPageProps> = ({ setIsAuthenticated }) => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); 

    if (username === 'test' && password === 'test') {
      setIsAuthenticated(true);
      navigate('/dashboard'); 
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 10H2C1.44772 10 1 10.4477 1 11V13C1 13.5523 1.44772 14 2 14H14C14.5523 14 15 13.5523 15 13V11C15 10.4477 14.5523 10 14 10Z" fill="white"/>
            <path d="M22 10H10C9.44772 10 9 10.4477 9 11V13C9 13.5523 9.44772 14 10 14H22C22.5523 14 23 13.5523 23 13V11C23 10.4477 22.5523 10 22 10Z" fill="white"/>
            <path d="M10 14L8 16L10 18H22C22.5523 18 23 17.5523 23 17V15C23 14.4477 22.5523 14 22 14H10Z" fill="white"/>
            <path d="M2 14L4 16L2 18H14C14.5523 18 15 17.5523 15 17V15C15 14.4477 14.5523 14 14 14H2Z" fill="white"/>
          </svg>
        </div>
        <h1>Schema Conversion Agent</h1>
        <p>Sign in to access your conversion dashboard</p>

        <div className="login-tabs">
          <button className="tab-active">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"></path><path d="M12 11c-1.333 0-2-1-2-2s.667-2 2-2 2 1 2 2-.667 2-2 2z"></path><path d="M16 16.035c-.454-1.295-1.745-2.035-4-2.035s-3.546.74-4 2.035V17h8v-1.015z"></path></svg>
            Login
          </button>
          
          <button className="tab-inactive" disabled>
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M4 17.27C4 17.27 4 17.27 4 17.27C4 17.27 4.001 17.27 4.001 17.27L12.001 21.921L20 17.27V9.752L12 5.079L4 9.752V17.27Z"></path><path d="M12.001 2.079L2 8.029L12.001 13.979L22 8.029L12.001 2.079Z"></path></svg>
            Register
          </button>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <h3>Welcome Back</h3>
          <p>Enter your credentials to access your account</p>

          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="test"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="****"
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="sign-in-button">
            Sign In
          </button>
        </form>

        
      </div>
    </div>
  );
};

export default LoginPage;