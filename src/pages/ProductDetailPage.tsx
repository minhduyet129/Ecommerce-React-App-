import { useParams, Link } from "react-router-dom";
import { useGetProductByIdQuery } from "../features/products/api/productApi";
import { useAppDispatch } from "../hooks/redux";
import { addToCart } from "../features/cart/slices/cartSlice";

export function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { data: product, isLoading, error } = useGetProductByIdQuery(Number(id));

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (error || !product) return (
    <div className="container-custom py-20 text-center">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">Product not found</h2>
      <Link to="/products" className="btn btn-primary">Back to Products</Link>
    </div>
  );

  return (
    <div className="bg-white pb-24">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 py-6 border-b border-slate-100">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to="/products" className="hover:text-primary-600 transition-colors">Collections</Link>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-slate-900 truncate max-w-[200px]">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="container-custom mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Product Image */}
          <div className="space-y-6">
            <div className="aspect-square bg-slate-50 rounded-3xl p-12 flex items-center justify-center border border-slate-100 shadow-soft group relative overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full object-contain group-hover:scale-110 transition-transform duration-700"
              />
              <button className="absolute top-6 right-6 p-3 bg-white rounded-xl shadow-soft text-slate-400 hover:text-red-500 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
            
            {/* Thumbnail Placeholders */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`aspect-square rounded-xl border-2 transition-all cursor-pointer ${i === 1 ? 'border-primary-600 bg-white' : 'border-transparent bg-slate-50 hover:bg-white hover:border-slate-200'}`}>
                   <img src={product.image} alt="" className="w-full h-full object-contain p-2 opacity-50" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col h-full py-4">
            <div className="space-y-6 flex-grow">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-primary-50 text-primary-600 text-[10px] font-black uppercase tracking-widest rounded-full">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1 text-sm font-bold text-yellow-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {product.rating.rate}
                    <span className="text-slate-400 font-medium">({product.rating.count} reviews)</span>
                  </div>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  {product.title}
                </h1>
                <p className="text-3xl font-black text-primary-600">${product.price}</p>
              </div>

              <div className="h-px bg-slate-100 w-full" />

              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Description</h3>
                <p className="text-slate-500 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="space-y-6 pt-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Authenticity</p>
                       <p className="text-sm font-bold text-slate-900">100% Genuine</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Warranty</p>
                       <p className="text-sm font-bold text-slate-900">24 Months</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="mt-12 space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-slate-100 rounded-xl bg-slate-50">
                  <button className="p-4 text-slate-400 hover:text-primary-600 transition-colors font-bold">-</button>
                  <span className="w-12 text-center font-black text-slate-900">1</span>
                  <button className="p-4 text-slate-400 hover:text-primary-600 transition-colors font-bold">+</button>
                </div>
                <button
                  onClick={() => dispatch(addToCart(product))}
                  className="btn btn-primary flex-grow h-[60px] text-lg shadow-strong"
                >
                  Add to Cart
                </button>
              </div>
              <p className="text-center text-xs font-bold text-slate-400 italic">
                Free shipping on orders over $100. Secure checkout guaranteed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
