import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', password: '' });
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(formData);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert("Account Created Successfully!");
    navigate('/login');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="text-3xl font-light">Create account</h2>
          <p className="text-gray-400 mt-2">Sign up to get started</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSignup}>
          <div className="space-y-4">
            <input type="text" placeholder="Full Name" required className="w-full bg-transparent border-b border-gray-700 py-2 outline-none focus:border-white transition" 
              onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
            <input type="email" placeholder="Email" required className="w-full bg-transparent border-b border-gray-700 py-2 outline-none focus:border-white transition" 
              onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <input type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-gray-700 py-2 outline-none focus:border-white transition" 
              onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            <input type="password" placeholder="Password" required className="w-full bg-transparent border-b border-gray-700 py-2 outline-none focus:border-white transition" 
              onChange={(e) => setFormData({...formData, password: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-white text-black font-semibold py-3 rounded-sm hover:bg-gray-200 transition">Sign Up</button>
        </form>
        <p className="text-center text-sm text-gray-400">
          Already have an account? <Link to="/login" className="text-white font-bold">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;