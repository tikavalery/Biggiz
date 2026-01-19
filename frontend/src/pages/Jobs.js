import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './Jobs.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    location: searchParams.get('location') || '',
    page: 1
  });
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category) params.append('category', filters.category);
      if (filters.location) params.append('location', filters.location);
      params.append('page', filters.page);
      params.append('limit', 12);

      const res = await axios.get(`${API_URL}/jobs?${params}`);
      setJobs(res.data.jobs);
      setPagination(res.data.pagination);
      
      // Update URL
      const newParams = new URLSearchParams();
      if (filters.search) newParams.set('search', filters.search);
      if (filters.category) newParams.set('category', filters.category);
      if (filters.location) newParams.set('location', filters.location);
      setSearchParams(newParams);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_URL}/categories`);
      setCategories(res.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value, page: 1 });
  };

  const handlePageChange = (newPage) => {
    setFilters({ ...filters, page: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="jobs-page">
      <div className="container">
        <div className="jobs-header">
          <h1>Browse Jobs</h1>
          <p>Find your perfect opportunity</p>
        </div>

        <div className="jobs-content">
          <div className="filters-sidebar">
            <div className="filter-section">
              <h3>Filters</h3>
              
              <div className="form-group">
                <label>Search</label>
                <input
                  type="text"
                  name="search"
                  value={filters.search}
                  onChange={handleFilterChange}
                  placeholder="Job title, company..."
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                >
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  placeholder="City, Country..."
                />
              </div>
            </div>
          </div>

          <div className="jobs-list">
            {loading ? (
              <div className="loading">Loading jobs...</div>
            ) : jobs.length > 0 ? (
              <>
                <div className="jobs-grid">
                  {jobs.map(job => (
                    <Link key={job._id} to={`/jobs/${job._id}`} className="job-card">
                      <h3>{job.title}</h3>
                      <p className="company">{job.company}</p>
                      <p className="location">{job.location}</p>
                      <span className="category">{job.categoryName}</span>
                      <span className="employment-type">{job.employmentType}</span>
                      <p className="description-preview">
                        {job.description.substring(0, 150)}...
                      </p>
                    </Link>
                  ))}
                </div>

                {pagination.pages > 1 && (
                  <div className="pagination">
                    <button
                      onClick={() => handlePageChange(filters.page - 1)}
                      disabled={filters.page === 1}
                      className="btn btn-outline"
                    >
                      Previous
                    </button>
                    <span>
                      Page {pagination.page} of {pagination.pages}
                    </span>
                    <button
                      onClick={() => handlePageChange(filters.page + 1)}
                      disabled={filters.page === pagination.pages}
                      className="btn btn-outline"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state">
                <h3>No jobs found</h3>
                <p>Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
