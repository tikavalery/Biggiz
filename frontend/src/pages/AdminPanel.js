import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './AdminPanel.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminPanel = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [categories, setCategories] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState('stats');
  const [loading, setLoading] = useState(true);
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });
  const [editingCategory, setEditingCategory] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      navigate('/');
    } else if (user && user.role === 'admin') {
      fetchData();
    }
  }, [user, authLoading, navigate, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'stats') {
        const res = await axios.get(`${API_URL}/admin/stats`);
        setStats(res.data);
      } else if (activeTab === 'categories') {
        const res = await axios.get(`${API_URL}/admin/categories`);
        setCategories(res.data);
      } else if (activeTab === 'jobs') {
        const res = await axios.get(`${API_URL}/admin/jobs`);
        setJobs(res.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await axios.post(`${API_URL}/admin/categories`, newCategory);
      setNewCategory({ name: '', description: '' });
      setSuccess('Category added successfully');
      fetchData();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add category');
    }
  };

  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await axios.put(`${API_URL}/admin/categories/${editingCategory._id}`, editingCategory);
      setEditingCategory(null);
      setSuccess('Category updated successfully');
      fetchData();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update category');
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/admin/categories/${categoryId}`);
      setSuccess('Category deleted successfully');
      fetchData();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to delete category');
    }
  };

  const handleToggleJobStatus = async (jobId) => {
    try {
      await axios.put(`${API_URL}/admin/jobs/${jobId}/status`);
      setSuccess('Job status updated');
      fetchData();
    } catch (error) {
      setError('Failed to update job status');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/admin/jobs/${jobId}`);
      setSuccess('Job deleted successfully');
      fetchData();
    } catch (error) {
      setError('Failed to delete job');
    }
  };

  if (authLoading || loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="admin-panel-page">
      <div className="container">
        <h1>Admin Panel</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="admin-tabs">
          <button
            className={activeTab === 'stats' ? 'active' : ''}
            onClick={() => setActiveTab('stats')}
          >
            Statistics
          </button>
          <button
            className={activeTab === 'categories' ? 'active' : ''}
            onClick={() => setActiveTab('categories')}
          >
            Categories
          </button>
          <button
            className={activeTab === 'jobs' ? 'active' : ''}
            onClick={() => setActiveTab('jobs')}
          >
            All Jobs
          </button>
        </div>

        <div className="admin-content">
          {activeTab === 'stats' && stats && (
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Jobs</h3>
                <p className="stat-number">{stats.totalJobs}</p>
              </div>
              <div className="stat-card">
                <h3>Active Jobs</h3>
                <p className="stat-number">{stats.activeJobs}</p>
              </div>
              <div className="stat-card">
                <h3>Total Users</h3>
                <p className="stat-number">{stats.totalUsers}</p>
              </div>
              <div className="stat-card">
                <h3>Categories</h3>
                <p className="stat-number">{stats.totalCategories}</p>
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="categories-admin">
              <div className="add-category-form">
                <h2>Add New Category</h2>
                <form onSubmit={handleAddCategory}>
                  <div className="form-group">
                    <label>Category Name *</label>
                    <input
                      type="text"
                      value={newCategory.name}
                      onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={newCategory.description}
                      onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Add Category
                  </button>
                </form>
              </div>

              <div className="categories-list">
                <h2>All Categories</h2>
                {categories.map(category => (
                  <div key={category._id} className="category-item">
                    {editingCategory?._id === category._id ? (
                      <form onSubmit={handleUpdateCategory} className="edit-form">
                        <input
                          type="text"
                          value={editingCategory.name}
                          onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                          required
                        />
                        <div className="edit-actions">
                          <button type="submit" className="btn btn-primary btn-small">
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingCategory(null)}
                            className="btn btn-secondary btn-small"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="category-info">
                          <h3>{category.name}</h3>
                          {category.description && <p>{category.description}</p>}
                          <span className={`status ${category.isActive ? 'active' : 'inactive'}`}>
                            {category.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                        <div className="category-actions">
                          <button
                            onClick={() => setEditingCategory(category)}
                            className="btn btn-outline btn-small"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(category._id)}
                            className="btn btn-danger btn-small"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'jobs' && (
            <div className="jobs-admin">
              <h2>All Jobs</h2>
              <div className="jobs-list">
                {jobs.map(job => (
                  <div key={job._id} className="job-item">
                    <div className="job-info">
                      <h3>
                        <a href={`/jobs/${job._id}`} target="_blank" rel="noopener noreferrer">
                          {job.title}
                        </a>
                      </h3>
                      <p className="company">{job.company}</p>
                      <p className="location">{job.location}</p>
                      <div className="job-meta">
                        <span className="category">{job.categoryName}</span>
                        <span className={`status ${job.isActive ? 'active' : 'inactive'}`}>
                          {job.isActive ? 'Active' : 'Inactive'}
                        </span>
                        <span>Posted by: {job.postedBy?.name || 'Unknown'}</span>
                      </div>
                    </div>
                    <div className="job-actions">
                      <button
                        onClick={() => handleToggleJobStatus(job._id)}
                        className={`btn btn-small ${job.isActive ? 'btn-secondary' : 'btn-primary'}`}
                      >
                        {job.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => handleDeleteJob(job._id)}
                        className="btn btn-danger btn-small"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
