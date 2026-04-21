import { Link } from 'react-router-dom';

export function CartPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shopping Cart</h1>
      <p className="text-gray-600 mb-4">Your cart is empty</p>
      <Link to="/products" className="text-blue-600 hover:underline">
        Continue Shopping
      </Link>
    </div>
  );
}