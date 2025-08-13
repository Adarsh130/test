import React from 'react';
import { SignIn } from '@clerk/clerk-react';

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 p-6">
      <div className="glass rounded-xl p-6">
        <SignIn signUpUrl="/signup" redirectUrl="/dashboard" />
      </div>
    </div>
  );
};

export default Login;
