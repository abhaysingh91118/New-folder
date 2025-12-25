import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('loggedInUser'));

  const logout = () => {
    localStorage.removeItem('loggedInUser');
    navigate('/login');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      
      <button onClick={logout} className="bg-red-600 px-6 py-2 rounded hover:bg-red-700">Logout</button>
    </div>
  );
};

export default Home;


