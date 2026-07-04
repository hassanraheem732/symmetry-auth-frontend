import { useParams, Link } from "react-router";
import { ArrowLeft, Edit, Trash2, ShoppingCart, Star } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();

  // Mock data - will be replaced with API call
  const product = {
    id: id,
    name: "Laptop Pro",
    category: "Electronics",
    price: "$1,299.99",
    stock: 45,
    description: "High-performance laptop with 16GB RAM, 512GB SSD, and Intel i7 processor. Perfect for developers and professionals.",
    rating: 4.5,
    reviews: 128,
    image: "/placeholder.png",
    createdAt: "2024-01-15",
    updatedAt: "2024-06-20",
  };

  return (
    <div>
      {/* Back Button */}
      <div className="mb-6">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                <div className="mt-2 flex items-center gap-2">
                  <span className="badge badge-manager">{product.category}</span>
                  <span className="flex items-center gap-1 text-sm text-gray-600">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
              </div>
              <span className="text-2xl font-bold text-blue-600">{product.price}</span>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-700">Description</h3>
              <p className="mt-2 text-gray-600">{product.description}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-gray-600">Stock</dt>
                <dd className={`font-medium ${product.stock < 20 ? "text-red-600" : "text-green-600"}`}>
                  {product.stock} units
                </dd>
              </div>
              <div>
                <dt className="text-sm text-gray-600">Product ID</dt>
                <dd className="font-medium">#{product.id}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-600">Created</dt>
                <dd className="font-medium">{product.createdAt}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-600">Last Updated</dt>
                <dd className="font-medium">{product.updatedAt}</dd>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="card">
            <h3 className="mb-4 text-lg font-semibold">Actions</h3>
            <div className="space-y-3">
              <button className="btn btn-primary w-full">
                <Edit className="mr-2 h-4 w-4" />
                Edit Product
              </button>
              <button className="btn btn-secondary w-full">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </button>
              <button className="btn btn-danger w-full">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Product
              </button>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="mb-4 text-lg font-semibold">Quick Stats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Sales</span>
                <span className="font-medium">342</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Revenue</span>
                <span className="font-medium">$12,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Rating</span>
                <span className="font-medium">4.5 ★</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}