import { ProductCard } from '../features/products/components/ProductCard';
import { useGetProductsQuery } from '../features/products/api/productApi';

export function ProductListPage() {
  const { data: products, isLoading, error } = useGetProductsQuery();

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
  
  if (error) return (
    <div className="container-custom py-20 text-center">
      <div className="inline-flex p-6 bg-red-50 rounded-2xl text-red-600 mb-6">
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Oops! Something went wrong</h2>
      <p className="text-slate-500 mb-8">We couldn't load the products. Please try again later.</p>
      <button onClick={() => window.location.reload()} className="btn btn-primary">Try Again</button>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header Section */}
      <div className="bg-white border-b border-slate-100 mb-12 py-16">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
            <a href="/" className="hover:text-primary-600 transition-colors">Home</a>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-900">Collections</span>
          </nav>
          <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Our Collections</h1>
          <p className="text-slate-500 max-w-2xl">Discover our wide range of premium products, from cutting-edge electronics to timeless fashion pieces. Each item is selected for quality and style.</p>
        </div>
      </div>

      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Filters Sidebar - Simplified for now */}
          <aside className="w-full lg:w-64 space-y-10 flex-shrink-0">
            <div className="space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Categories</h3>
              <div className="space-y-3">
                {['All Products', 'Electronics', 'Jewelery', "Men's Clothing", "Women's Clothing"].map((cat) => (
                  <label key={cat} className="flex items-center gap-3 group cursor-pointer">
                    <input type="radio" name="category" className="w-5 h-5 border-2 border-slate-200 text-primary-600 focus:ring-primary-600 rounded-lg transition-all" />
                    <span className="text-sm font-bold text-slate-500 group-hover:text-slate-900 transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Price Range</h3>
              <div className="space-y-4">
                <input type="range" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600" />
                <div className="flex justify-between text-xs font-bold text-slate-400">
                  <span>$0</span>
                  <span>$1000+</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-primary-600 rounded-2xl text-white space-y-4 relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="font-black text-xl leading-tight">Member <br />Exclusive</h4>
                <p className="text-xs text-white/80">Get 15% off your first order when you sign up.</p>
                <button className="mt-4 text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-white text-primary-600 rounded-lg">Sign Up</button>
              </div>
              <svg className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.047a1 1 0 01.897.447l1.35 2.031 2.392.4a1 1 0 01.567 1.703l-1.731 1.687.41 2.383a1 1 0 01-1.452 1.054L11.3 9.42l-2.133 1.121a1 1 0 01-1.452-1.054l.41-2.383-1.73-1.687a1 1 0 01.566-1.703l2.392-.4 1.35-2.031a1 1 0 01.897-.447L11.3 1.047z" clipRule="evenodd" />
              </svg>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-grow">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
              <p className="text-sm font-bold text-slate-400 italic">Showing {products?.length || 0} results</p>
              <div className="flex items-center gap-4">
                <span className="text-xs font-black uppercase tracking-widest text-slate-900">Sort by:</span>
                <select className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-600 focus:ring-2 focus:ring-primary-600 outline-none">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {products?.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
