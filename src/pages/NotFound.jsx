import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 p-6 text-white">
      <div className="text-center max-w-lg">
        <div className="text-7xl font-extrabold">404</div>
        <h1 className="mt-3 text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-dark-300">The page you’re looking for doesn’t exist or has been moved.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link to="/" className="btn-secondary">Go to Home</Link>
          <Link to="/dashboard" className="btn-primary">Go to Dashboard</Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;


