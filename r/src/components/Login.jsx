import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const userFound = users.find(u => u.email === email && u.password === password);

    if (userFound) {
      localStorage.setItem('loggedInUser', JSON.stringify(userFound));
      navigate('/home');
    } else {
      alert("Invalid Credentials!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="text-3xl font-light">Welcome back</h2>
          <p className="text-gray-400 mt-2">Sign in to continue</p>
        </div>
        <form className="mt-10 space-y-8" onSubmit={handleLogin}>
          <div className="space-y-6">
            <input type="email" placeholder="Email" required className="w-full bg-transparent border-b border-gray-700 py-2 outline-none focus:border-white transition" 
              onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" required className="w-full bg-transparent border-b border-gray-700 py-2 outline-none focus:border-white transition" 
              onChange={(e) => setPassword(e.target.value)} />
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-400">
            <label className="flex items-center gap-2"><input type="checkbox" className="accent-white" /> Remember me</label>
            <a href="#" className="hover:text-white">Forgot password?</a>
          </div>

          <button type="submit" className="w-full bg-white text-black font-semibold py-3 rounded-sm hover:bg-gray-200 transition">Sign In</button>
        </form>
        <p className="text-center text-sm text-gray-400">
          Don't have an account? <Link to="/signup" className="text-white font-bold">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;