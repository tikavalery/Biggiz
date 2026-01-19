import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './JobDetail.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const res = await axios.get(`${API_URL}/jobs/${id}`);
      setJob(res.data);
    } catch (error) {
      setError('Job not found');
      console.error('Error fetching job:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading job details...</div>;
  }

  if (error || !job) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Job not found</h2>
          <Link to="/jobs" className="btn btn-primary">
            Browse Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="job-detail-page">
      <div className="container">
        <Link to="/jobs" className="back-link">← Back to Jobs</Link>
        
        <div className="job-detail">
          <div className="job-header">
            <h1>{job.title}</h1>
            <div className="job-meta">
              <span className="company">{job.company}</span>
              <span className="location">{job.location}</span>
              <span className="category">{job.categoryName}</span>
              <span className="employment-type">{job.employmentType}</span>
            </div>
          </div>

          <div className="job-content">
            <div className="job-main">
              <section className="job-section">
                <h2>Job Description</h2>
                <div className="description-content">
                  {job.description.split('\n').map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>

              {job.responsibilities && job.responsibilities.length > 0 && (
                <section className="job-section">
                  <h2>Responsibilities</h2>
                  <ul>
                    {job.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                </section>
              )}

              {job.requirements && job.requirements.length > 0 && (
                <section className="job-section">
                  <h2>Requirements</h2>
                  <ul>
                    {job.requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <div className="job-sidebar">
              <div className="sidebar-card">
                <h3>Job Details</h3>
                <div className="detail-item">
                  <strong>Employment Type:</strong>
                  <span>{job.employmentType}</span>
                </div>
                {job.salary && (job.salary.min || job.salary.max) && (
                  <div className="detail-item">
                    <strong>Salary:</strong>
                    <span>
                      {job.salary.min && job.salary.max
                        ? `${job.salary.currency} ${job.salary.min} - ${job.salary.max}`
                        : job.salary.min
                        ? `From ${job.salary.currency} ${job.salary.min}`
                        : `Up to ${job.salary.currency} ${job.salary.max}`}
                      {job.salary.isNegotiable && ' (Negotiable)'}
                    </span>
                  </div>
                )}
                <div className="detail-item">
                  <strong>Posted:</strong>
                  <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="detail-item">
                  <strong>Views:</strong>
                  <span>{job.views}</span>
                </div>
              </div>

              <div className="sidebar-card">
                <h3>Contact Information</h3>
                <div className="contact-info">
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${job.contactEmail}`}>{job.contactEmail}</a>
                  </p>
                  {job.contactPhone && (
                    <p>
                      <strong>Phone:</strong> {job.contactPhone}
                    </p>
                  )}
                  {job.applicationUrl && (
                    <a
                      href={job.applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-block"
                    >
                      Apply Now
                    </a>
                  )}
                </div>
              </div>

              <div className="sidebar-card">
                <h3>Posted By</h3>
                <p>{job.postedByName}</p>
                {job.postedBy?.company && <p>{job.postedBy.company}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
