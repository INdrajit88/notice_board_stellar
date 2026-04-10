import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

export default function Landing() {
  const [status, setStatus] = useState('Checking connectivity...');

  useEffect(() => {
    // Quick health check to our new fullstack backend
    fetch('/api/status')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'ok') setStatus('Backend Sync: Online');
      })
      .catch(() => setStatus('Backend Sync: Offline (RPC Fallback)'));
  }, []);

  return (
    <div className="landing-container">
      {/* Animated Background Elements */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <nav className="navbar">
        <div className="logo">
          <div className="logo-dot"></div>
          NoticeBoard
        </div>
        <div className="nav-links">
          <a href="https://stellar.org" target="_blank" rel="noreferrer">Powered by Stellar</a>
        </div>
      </nav>

      <main className="hero">
        <div className="badge">Decentralized Communication</div>
        
        <h1>
          The Future of <span>Public Notices</span>
        </h1>
        
        <p>
          Experience censorship-resistant, decentralized broadcasting. 
          Post announcements, pin important updates, and manage a public bulletin board backed by the Soroban smart contract network.
        </p>
        
        <div className="cta-group">
          <Link to="/board" className="btn-primary">
            Launch Dapp 
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
          <a href="#features" className="btn-secondary">Read Docs</a>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <h3>100%</h3>
            <p>On-Chain</p>
          </div>
          <div className="stat-card">
            <h3 style={{ fontSize: '1.2rem', marginTop: '10px', color: '#00f0ff' }}>{status}</h3>
            <p>API Status</p>
          </div>
        </div>
      </main>
    </div>
  );
}
