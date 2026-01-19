import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <h2>Biggiz</h2>
            <span>African Job Board</span>
          </Link>
          
          <div className="navbar-links">
            <Link to="/jobs">Browse Jobs</Link>
            
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin">Admin Panel</Link>
                )}
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/post-job">Post Job</Link>
                <span className="user-name">{user.name}</span>
                <button onClick={handleLogout} className="btn btn-outline">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">
                  <button className="btn btn-primary">Sign Up</button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
