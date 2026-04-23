import { Link } from "react-router-dom";
import type { Product } from "../types";
import { useAppDispatch } from "../../../hooks/redux";
import { addToCart } from "../../cart/slices/cartSlice";

interface ProductCardProps {
  product: Product;
}
export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
  };
  return (
    <Link
      to={`/products/${product.id}`}
      className="group card overflow-hidden animate-fade-in"
    >
      {/* Ảnh sản phẩm */}
      <div className="aspect-[4/5] p-6 flex items-center justify-center bg-slate-50 relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-110 transition-transform duration-500 z-10"
        />
        <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/5 transition-colors duration-300" />
        
        {/* Quick Add Button Overlay */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 left-4 right-4 bg-white text-slate-900 py-3 rounded-xl font-bold shadow-strong opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20 hover:bg-primary-600 hover:text-white"
        >
          Add to Cart
        </button>
      </div>

      {/* Thông tin sản phẩm */}
      <div className="p-5 space-y-2">
        <div className="flex justify-between items-start">
          <p className="text-[10px] font-bold tracking-widest text-primary-600 uppercase">
            {product.category}
          </p>
          <div className="flex items-center gap-1 text-xs font-bold text-slate-400">
            <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {product.rating.rate}
          </div>
        </div>
        
        <h3 className="font-bold text-slate-800 line-clamp-1 group-hover:text-primary-600 transition-colors">
          {product.title}
        </h3>
        
        <div className="flex items-center justify-between pt-2">
          <span className="text-xl font-black text-slate-900">
            ${product.price}
          </span>
          <span className="text-[10px] text-slate-400 font-medium italic">
            {product.rating.count} reviews
          </span>
        </div>
      </div>
    </Link>
  );
}
