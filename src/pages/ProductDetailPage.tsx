import { useParams, Link } from "react-router-dom";
import { useGetProductByIdQuery } from "../features/products/api/productApi";
import { Button } from "../components/common/Button";
import { useAppDispatch } from "../hooks/redux";
import { addToCart } from "../features/cart/slices/cartSlice";

export function ProductDetailPage() {
  const { id } = useParams();
  const productId = Number(id);
  const { data: product, isLoading, error } = useGetProductByIdQuery(productId);
  const dispatch = useAppDispatch();
  const handleAddToCart = () =>{
    if(product){
      dispatch(addToCart(product));
    }
  }
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
        <p className="mt-2 text-gray-600">Loading...</p>
      </div>
    );
  }
  // Hiển thị lỗi
  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <p className="text-red-500">Product not found</p>
        <Link
          to="/products"
          className="text-blue-600 hover:underline mt-2 inline-block"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  // Hiển thị chi tiết sản phẩm
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Nút quay lại */}
      <Link
        to="/products"
        className="text-blue-600 hover:underline mb-6 inline-block"
      >
        ← Back to Products
      </Link>

      {/* Layout 2 cột: Ảnh | Thông tin */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Cột 1: Ảnh */}
        <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 object-contain"
          />
        </div>

        {/* Cột 2: Thông tin */}
        <div>
          <p className="text-sm text-gray-500 capitalize mb-2">
            {product.category}
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>
          <div className="flex items-center mb-4">
            <span className="text-2xl font-bold text-blue-600">
              ${product.price}
            </span>
            <span className="ml-4 text-sm text-gray-500">
              ★ {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>
          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Nút thêm vào giỏ - sẽ làm ở ngày sau */}
          <Button onClick={handleAddToCart} className="w-full md:w-auto">Add to Cart</Button>
        </div>
      </div>
    </div>
  );
}
