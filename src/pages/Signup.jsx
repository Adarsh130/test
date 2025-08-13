import React from 'react';
import { SignUp } from '@clerk/clerk-react';

const Signup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 p-6">
      <div className="glass rounded-xl p-6">
        <SignUp signInUrl="/login" redirectUrl="/dashboard" />
      </div>
    </div>
  );
};

export default Signup;
