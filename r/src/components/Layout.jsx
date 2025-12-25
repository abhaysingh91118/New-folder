import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Users as UsersIcon, LogOut } from 'lucide-react';

const Layout = ({ children, title, subtitle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser')) || { email: 'guest@gmail.com' };

  return (
    <div className="flex min-h-screen bg-[#050505] text-white font-sans">
   
      <aside className="w-64 border-r border-gray-900 flex flex-col fixed h-full bg-[#050505]">
        <div className="p-6 text-2xl font-bold tracking-tight">Ecom</div>
        
        <div className="px-4 mb-8">
          <div className="bg-[#0f1115] p-3 rounded-lg border border-gray-900">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Logged in as:</p>
            <p className="text-sm font-medium truncate">{loggedInUser.email}</p>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {[
            { name: 'Home', path: '/home', icon: <LayoutDashboard size={18}/> },
            { name: 'Products', path: '/products', icon: <ShoppingBag size={18}/> },
            { name: 'Users', path: '/users', icon: <UsersIcon size={18}/> },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all ${
                location.pathname === item.path ? 'bg-[#161b22] text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              {item.icon} {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-900">
          <button 
            onClick={() => { localStorage.removeItem('loggedInUser'); navigate('/login'); }}
            className="flex items-center justify-center gap-2 w-full bg-white text-black py-2.5 rounded-md font-semibold hover:bg-gray-200 transition"
          >
            <LogOut size={18}/> Logout
          </button>
          <p className="text-center text-[10px] text-gray-600 mt-4">© Ecom App</p>
        </div>
      </aside>

 
      <main className="ml-64 flex-1 p-10">
        <header className="mb-10">
          <h1 className="text-3xl font-semibold">{title}</h1>
          <p className="text-gray-500 mt-1">{subtitle}</p>
        </header>
        {children}
      </main>
    </div>
  );
};

export default Layout;