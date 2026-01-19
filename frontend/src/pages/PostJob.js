import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import './PostJob.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const PostJob = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    company: user?.company || '',
    location: '',
    category: '',
    employmentType: 'Full-time',
    salary: {
      min: '',
      max: '',
      currency: 'USD',
      isNegotiable: false
    },
    requirements: [''],
    responsibilities: [''],
    contactEmail: user?.email || '',
    contactPhone: user?.phone || '',
    applicationUrl: ''
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    } else {
      fetchCategories();
    }
  }, [user, authLoading, navigate]);

  const fetchCategories = async () => {
    setCategoriesLoading(true);
    try {
      const res = await axios.get(`${API_URL}/categories`);
      console.log('Categories fetched:', res.data);
      if (res.data && Array.isArray(res.data)) {
        setCategories(res.data);
        if (res.data.length === 0) {
          setError('No categories available. Please contact an administrator to add categories.');
        }
      } else {
        console.error('Categories data is not an array:', res.data);
        setError('Failed to load categories. Please refresh the page.');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setError(`Failed to load categories: ${error.response?.data?.message || error.message}`);
    } finally {
      setCategoriesLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('salary.')) {
      const salaryField = name.split('.')[1];
      setFormData({
        ...formData,
        salary: {
          ...formData.salary,
          [salaryField]: type === 'checkbox' ? checked : value
        }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    setError('');
  };

  const handleArrayChange = (field, index, value) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayItem = (field) => {
    setFormData({
      ...formData,
      [field]: [...formData[field], '']
    });
  };

  const removeArrayItem = (field, index) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Clean up empty array items
    const cleanedData = {
      ...formData,
      requirements: formData.requirements.filter(r => r.trim() !== ''),
      responsibilities: formData.responsibilities.filter(r => r.trim() !== ''),
      salary: {
        ...formData.salary,
        min: formData.salary.min ? parseFloat(formData.salary.min) : undefined,
        max: formData.salary.max ? parseFloat(formData.salary.max) : undefined
      }
    };

    try {
      const res = await axios.post(`${API_URL}/jobs`, cleanedData);
      navigate(`/jobs/${res.data._id}`);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to post job');
      console.error('Error posting job:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="post-job-page">
      <div className="container">
        <h1>Post a New Job</h1>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="post-job-form">
          <div className="form-section">
            <h2>Job Information</h2>
            
            <div className="form-group">
              <label>Job Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="e.g. Senior Software Engineer"
              />
            </div>

            <div className="form-group">
              <label>Job Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Describe the job position, what you're looking for..."
                rows={8}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Company *</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Lagos, Nigeria"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  disabled={categoriesLoading}
                >
                  <option value="">
                    {categoriesLoading ? 'Loading categories...' : 'Select a category'}
                  </option>
                  {categories.map(cat => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {categoriesLoading && <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '5px' }}>Loading categories...</p>}
                {!categoriesLoading && categories.length === 0 && (
                  <p style={{ fontSize: '12px', color: '#dc2626', marginTop: '5px' }}>
                    No categories available. Please seed the database first.
                  </p>
                )}
              </div>

              <div className="form-group">
                <label>Employment Type *</label>
                <select
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                  required
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Temporary">Temporary</option>
                  <option value="Internship">Internship</option>
                  <option value="Freelance">Freelance</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Salary Information</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Minimum Salary</label>
                <input
                  type="number"
                  name="salary.min"
                  value={formData.salary.min}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label>Maximum Salary</label>
                <input
                  type="number"
                  name="salary.max"
                  value={formData.salary.max}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label>Currency</label>
                <select
                  name="salary.currency"
                  value={formData.salary.currency}
                  onChange={handleChange}
                >
                  <option value="USD">USD</option>
                  <option value="NGN">NGN</option>
                  <option value="ZAR">ZAR</option>
                  <option value="KES">KES</option>
                  <option value="GHS">GHS</option>
                  <option value="EGP">EGP</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>
                <input
                  type="checkbox"
                  name="salary.isNegotiable"
                  checked={formData.salary.isNegotiable}
                  onChange={handleChange}
                />
                Salary is negotiable
              </label>
            </div>
          </div>

          <div className="form-section">
            <h2>Responsibilities</h2>
            {formData.responsibilities.map((resp, index) => (
              <div key={index} className="array-input-group">
                <input
                  type="text"
                  value={resp}
                  onChange={(e) => handleArrayChange('responsibilities', index, e.target.value)}
                  placeholder="Enter responsibility"
                />
                {formData.responsibilities.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeArrayItem('responsibilities', index)}
                    className="btn btn-danger btn-small"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => addArrayItem('responsibilities')}
              className="btn btn-outline btn-small"
            >
              Add Responsibility
            </button>
          </div>

          <div className="form-section">
            <h2>Requirements</h2>
            {formData.requirements.map((req, index) => (
              <div key={index} className="array-input-group">
                <input
                  type="text"
                  value={req}
                  onChange={(e) => handleArrayChange('requirements', index, e.target.value)}
                  placeholder="Enter requirement"
                />
                {formData.requirements.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeArrayItem('requirements', index)}
                    className="btn btn-danger btn-small"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => addArrayItem('requirements')}
              className="btn btn-outline btn-small"
            >
              Add Requirement
            </button>
          </div>

          <div className="form-section">
            <h2>Contact Information</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Contact Email *</label>
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Contact Phone</label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Application URL</label>
              <input
                type="url"
                name="applicationUrl"
                value={formData.applicationUrl}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
              {loading ? 'Posting Job...' : 'Post Job'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn btn-secondary btn-large"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
