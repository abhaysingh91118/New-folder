import Layout from './Layout';

const Products = () => {
  const products = [
    { id: 1, name: "Men's Casual Shirt", brand: "Zudio", price: 899, rating: 4.2, category: "Mens", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400" },
    { id: 2, name: "Women's Floral Dress", brand: "Zara", price: 2499, rating: 4.6, category: "Womens", img: "https://images.unsplash.com/photo-1572804013307-5977a1394021?w=400" },
    { id: 3, name: "Kids Denim Jacket", brand: "Zudio", price: 1299, rating: 4.3, category: "Kids", img: "https://images.unsplash.com/photo-1519278406113-5b303493833b?w=400" },
  ];

  return (
    <Layout title="Products" subtitle="Browse and filter products (100 products)">
    
      <div className="bg-[#0a0a0a] border border-gray-900 p-6 rounded-xl mb-8 grid grid-cols-3 gap-6">
        {['Brand', 'Category', 'Price Range'].map(label => (
          <div key={label}>
            <label className="text-xs text-gray-500 block mb-2">{label}</label>
            <select className="w-full bg-[#111] border border-gray-800 rounded-lg p-2.5 text-sm outline-none focus:border-gray-600">
              <option>All {label}s</option>
            </select>
          </div>
        ))}
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(p => (
          <div key={p.id} className="bg-[#0d0d0d] border border-gray-900 rounded-2xl overflow-hidden group">
            <div className="relative h-72 overflow-hidden">
               <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-[10px] px-2 py-1 rounded text-white z-10">{p.brand}</span>
               <img src={p.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-medium">{p.name}</h3>
              <p className="text-gray-500 text-sm mb-3">{p.category}</p>
              <div className="flex justify-between items-center mb-5">
                <span className="text-2xl font-bold">₹{p.price}</span>
                <span className="text-yellow-500 text-sm flex items-center gap-1">★ {p.rating}</span>
              </div>
              <button className="w-full bg-white text-black py-3 rounded-xl font-bold hover:bg-gray-200 transition">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default Products;