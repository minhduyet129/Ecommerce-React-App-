import { Link } from "react-router-dom";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}
export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`}
    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Ảnh sản phẩm */}
      <div className="h-48 p-4 flex items-center justify-center bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>
      {/* Thông tin sản phẩm */}
      <div className="p-4">
        <p className="text-sm text-gray-500 capitalize">{product.category}</p>
        <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">{product.title}</h3>
        <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-blue-600">{product.price}</span>
            <div className="flex items-center text-sm text-gray-500">
                <span>★ {product.rating.rate}</span>
                <span className="ml-1">({product.rating.count})</span>
            </div>
        </div>
      </div>
    </Link>
  );
}
