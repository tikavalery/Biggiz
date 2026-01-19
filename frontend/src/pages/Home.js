import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Home = () => {
  const [recentJobs, setRecentJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentJobs();
    fetchCategories();
  }, []);

  const fetchRecentJobs = async () => {
    try {
      const res = await axios.get(`${API_URL}/jobs?limit=6`);
      setRecentJobs(res.data.jobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_URL}/categories`);
      setCategories(res.data.slice(0, 12));
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Find Your Dream Job in Africa</h1>
          <p>Connect with top employers across the continent</p>
          <div className="hero-actions">
            <Link to="/jobs" className="btn btn-primary btn-large">
              Browse Jobs
            </Link>
            <Link to="/register" className="btn btn-outline btn-large">
              Post a Job
            </Link>
          </div>
        </div>
      </section>

      <section className="recent-jobs">
        <div className="container">
          <h2>Recent Job Postings</h2>
          {loading ? (
            <div className="loading">Loading jobs...</div>
          ) : recentJobs.length > 0 ? (
            <div className="jobs-grid">
              {recentJobs.map(job => (
                <Link key={job._id} to={`/jobs/${job._id}`} className="job-card">
                  <h3>{job.title}</h3>
                  <p className="company">{job.company}</p>
                  <p className="location">{job.location}</p>
                  <span className="category">{job.categoryName}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No jobs posted yet</h3>
              <p>Be the first to post a job!</p>
            </div>
          )}
          <div className="view-all">
            <Link to="/jobs" className="btn btn-outline">
              View All Jobs
            </Link>
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="container">
          <h2>Browse by Category</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <Link
                key={category._id}
                to={`/jobs?category=${category._id}`}
                className="category-card"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
