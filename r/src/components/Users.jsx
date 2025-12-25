import Layout from './Layout';

const Users = () => {
  const users = [
    { name: "John Doe", email: "john.doe@example.com", phone: "9876543210", orders: 24, joined: "15/01/2023", rating: 4.5, img: "https://i.pravatar.cc/150?u=1" },
    { name: "Sarah Smith", email: "sarah.smith@example.com", phone: "9876543211", orders: 31, joined: "20/02/2023", rating: 4.8, img: "https://i.pravatar.cc/150?u=2" },
    { name: "Mike Johnson", email: "mike.johnson@example.com", phone: "9876543212", orders: 12, joined: "10/03/2023", rating: 3.9, img: "https://i.pravatar.cc/150?u=3" },
  ];

  return (
    <Layout title="Users" subtitle="Manage and filter users (100 users)">
      <div className="bg-[#0a0a0a] border border-gray-900 p-6 rounded-xl mb-8">
        <label className="text-xs text-gray-500 block mb-2">User Rating</label>
        <select className="w-64 bg-[#111] border border-gray-800 rounded-lg p-2.5 text-sm outline-none">
          <option>All Ratings</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((u, i) => (
          <div key={i} className="bg-[#0d0d0d] border border-gray-900 p-6 rounded-2xl">
            <div className="flex items-center gap-4 mb-6">
              <img src={u.img} className="w-14 h-14 rounded-full border-2 border-gray-800" />
              <div>
                <h4 className="text-lg font-semibold">{u.name}</h4>
                <p className="text-yellow-500 text-sm">★ {u.rating}</p>
              </div>
            </div>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2"> {u.email}</div>
              <div className="flex items-center gap-2"> {u.phone}</div>
              <div className="flex items-center gap-2"> {u.orders} orders</div>
              <div className="flex items-center gap-2 text-xs"> Joined {u.joined}</div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default Users;