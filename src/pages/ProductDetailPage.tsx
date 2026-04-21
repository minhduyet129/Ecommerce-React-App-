import { useParams, Link } from 'react-router-dom';

export function ProductDetailPage() {
  const { id } = useParams();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/products" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Products
      </Link>
      <h1 className="text-2xl font-bold text-gray-900">Product Detail</h1>
      <p className="text-gray-600">Product ID: {id}</p>
    </div>
  );
}