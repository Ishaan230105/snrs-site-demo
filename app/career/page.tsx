'use client';

import { useState, useEffect } from 'react';
import './Career.css';

// Define a type for the job data coming from Google Sheets
interface Job {
  id: string;
  title: string;
  experience: string;
  location: string;
  type: string;
  description: string;
  qualifications: string;
}

export default function Career() {
  const [currentOpenings, setCurrentOpenings] = useState<Job[]>([]);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Replace this with your actual Google Sheet ID
  const SHEET_ID = '1qmV34lVzvBcnh81TfnNEYgj4v7E8u2teuI0KUXxz3ms'; 

  useEffect(() => {
    // Fetch the Google Sheet data as JSON
    fetch(`https://opensheet.elk.sh/${SHEET_ID}/Sheet1`)
      .then(res => res.json())
      .then(data => {
        // Only set data if it actually returned an array of jobs
        if (Array.isArray(data)) {
            setCurrentOpenings(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load jobs from Google Sheets", err);
        setLoading(false);
      });
  }, []);

  const toggleJobDetails = (id: string) => {
    setExpandedJob(expandedJob === id ? null : id);
  };

  return (
    <div className="career-page">
      <div className="page-banner">
        <div className="banner-bg career-bg"></div>
        <div className="banner-overlay"></div>
        <h1>Build Your Career With Us</h1>
      </div>

      <section className="career-section">
        <div className="career-header">
            <h2>Current Openings</h2>
            <p>Click on a position to view details, then scroll down to apply.</p>
        </div>
        
        <div className="jobs-container">
          {loading ? (
            <p className="no-jobs-msg">Loading opportunities...</p>
          ) : currentOpenings.length > 0 ? (
            currentOpenings.map((job) => (
              <div 
                className={`job-card ${expandedJob === job.id ? 'expanded' : ''}`} 
                key={job.id}
                onClick={() => toggleJobDetails(job.id)}
              >
                <div className="job-summary">
                    <div className="job-info">
                        <h3>{job.title}</h3>
                        <div className="job-tags">
                            <span className="tag experience">{job.experience}</span>
                            <span className="tag location">{job.location}</span>
                            <span className="tag type">{job.type}</span>
                        </div>
                    </div>
                    <div className="expand-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            {expandedJob === job.id 
                                ? <polyline points="18 15 12 9 6 15"></polyline> 
                                : <polyline points="6 9 12 15 18 9"></polyline>
                            }
                        </svg>
                    </div>
                </div>

                {expandedJob === job.id && (
                    <div className="job-details">
                        <div className="detail-group">
                            <h4>Job Description</h4>
                            <p>{job.description}</p>
                        </div>
                        <div className="detail-group">
                            <h4>Qualifications Required</h4>
                            <p>{job.qualifications}</p>
                        </div>
                    </div>
                )}
              </div>
            ))
          ) : (
            <p className="no-jobs-msg">There are currently no open positions, but we are always looking for great talent. Drop your resume below!</p>
          )}
        </div>

        <div id="apply-section" className="application-form-container">
            <h3>Submit Your Application</h3>
            <p className="form-subtitle">Fill out the form below and attach your resume. Our HR team will get back to you.</p>
            
            <form 
              className="application-form" 
              action="https://formspree.io/f/mjybzozq" 
              method="POST" 
              encType="multipart/form-data"
            >
                <div className="form-row">
                    <div className="input-group">
                        <label>Position Applying For *</label>
                        <select name="Position" required>
                            <option value="">Select a position...</option>
                            {currentOpenings.map(job => (
                                <option key={job.id} value={job.title}>{job.title}</option>
                            ))}
                            <option value="General Application">General Application</option>
                        </select>
                    </div>
                    <div className="input-group">
                        <label>Full Name *</label>
                        <input type="text" name="FullName" required />
                    </div>
                </div>

                <div className="form-row">
                    <div className="input-group">
                        <label>Email Address *</label>
                        <input type="email" name="Email" required />
                    </div>
                    <div className="input-group">
                        <label>Mobile Number *</label>
                        <input type="tel" name="Mobile" required />
                    </div>
                </div>

                <div className="form-row">
                    <div className="input-group">
                        <label>Date of Birth *</label>
                        <input type="date" name="DOB" required />
                    </div>
                    <div className="input-group">
                        <label>Upload Resume (PDF only) *</label>
                        <input type="file" name="Resume" accept=".pdf" required className="file-input" />
                    </div>
                </div>

                <div className="input-group">
                    <label>Current Address *</label>
                    <textarea name="Address" rows={3} required></textarea>
                </div>

                <button type="submit" className="submit-btn">Submit Application</button>
            </form>
        </div>
      </section>
    </div>
  );
}