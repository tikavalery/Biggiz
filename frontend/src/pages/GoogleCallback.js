import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Auth.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const GoogleCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if (error) {
      navigate('/login?error=google_auth_failed');
      return;
    }

    if (token) {
      // Store token and fetch user data
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // Fetch user data
      axios.get(`${API_URL}/auth/me`)
        .then(res => {
          // Update auth context
          window.location.href = '/dashboard';
        })
        .catch(err => {
          console.error('Error fetching user:', err);
          navigate('/login?error=google_auth_failed');
        });
    } else {
      navigate('/login?error=google_auth_failed');
    }
  }, [searchParams, navigate]);

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h2>Completing Sign In...</h2>
          <p>Please wait while we sign you in with Google.</p>
        </div>
      </div>
    </div>
  );
};

export default GoogleCallback;
