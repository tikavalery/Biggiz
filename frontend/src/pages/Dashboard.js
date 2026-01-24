import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './Dashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    } else if (user) {
      fetchJobs();
    }
  }, [user, authLoading, navigate]);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${API_URL}/jobs/user/my-jobs`);
      setJobs(res.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/jobs/${jobId}`);
      setJobs(jobs.filter(job => job._id !== jobId));
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Failed to delete job');
    }
  };

  if (authLoading || loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <h1>My Dashboard</h1>
          <Link to="/post-job" className="btn btn-primary">
            Post New Job
          </Link>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>{jobs.length}</h3>
            <p>Total Jobs Posted</p>
          </div>
          <div className="stat-card">
            <h3>{jobs.filter(j => j.isActive).length}</h3>
            <p>Active Jobs</p>
          </div>
          <div className="stat-card">
            <h3>{jobs.reduce((sum, j) => sum + (j.views || 0), 0)}</h3>
            <p>Total Views</p>
          </div>
        </div>

        <div className="my-jobs">
          <h2>My Job Postings</h2>
          {jobs.length > 0 ? (
            <div className="jobs-list">
              {jobs.map(job => (
                <div key={job._id} className="job-item">
                  <div className="job-item-content">
                    <h3>
                      <Link to={`/jobs/${job._id}`}>{job.title}</Link>
                    </h3>
                    <p className="company">{job.company}</p>
                    <p className="location">{job.location}</p>
                    <div className="job-meta">
                      <span className="category">{job.categoryName}</span>
                      <span className={`status ${job.isActive ? 'active' : 'inactive'}`}>
                        {job.isActive ? 'Active' : 'Inactive'}
                      </span>
                      <span className="views">{job.views || 0} views</span>
                    </div>
                    <p className="posted-date">
                      Posted: {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="job-item-actions">
                    <Link to={`/jobs/${job._id}`} className="btn btn-outline">
                      View
                    </Link>
                    <Link to={`/jobs/${job._id}/edit`} className="btn btn-primary">
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(job._id)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No jobs posted yet</h3>
              <p>Start by posting your first job!</p>
              <Link to="/post-job" className="btn btn-primary">
                Post Your First Job
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
