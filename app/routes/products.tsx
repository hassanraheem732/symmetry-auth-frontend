import { useState, useEffect } from "react";
import { Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import { Link } from "react-router";
import { apiClient } from "../lib/api-client";
import { useAuth } from "../hooks/use-auth.ts";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  categoryId: number | null;
  category?: { id: number; name: string } | null;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface ProductsResponse {
  data: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export default function Products() {
  const { hasRole } = useAuth();
  const canManage = hasRole(["MANAGER", "ADMIN"]);
  const canDelete = hasRole(["ADMIN"]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiClient
      .get<Category[]>("/api/products/categories")
      .then((data) => setCategories(data))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    const params: Record<string, string> = {
      page: String(page),
      limit: "10",
    };
    if (searchTerm) params.search = searchTerm;
    if (selectedCategory) params.categoryId = selectedCategory;

    const query = new URLSearchParams(params).toString();

    apiClient
      .get<ProductsResponse>(`/api/products?${query}`)
      .then((res) => {
        setProducts(res.data);
        setTotalPages(res.pagination.totalPages);
        setTotal(res.pagination.total);
      })
      .catch(() => {
        setError("Failed to load products");
        setProducts([]);
      })
      .finally(() => setIsLoading(false));
  }, [searchTerm, selectedCategory, page]);

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this product?")) return;
    try {
      await apiClient.delete(`/api/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Failed to delete product (check your role permissions).");
    }
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600">Manage your product catalog</p>
        </div>
        {canManage && (
          <Link to="/products/new" className="btn btn-primary">
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Link>
        )}
      </div>

      <div className="card mb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setPage(1);
                setSearchTerm(e.target.value);
              }}
              className="input pl-10"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => {
              setPage(1);
              setSelectedCategory(e.target.value);
            }}
            className="input sm:w-48"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card">
        {isLoading ? (
          <p className="py-8 text-center text-gray-500">Loading products...</p>
        ) : error ? (
          <p className="py-8 text-center text-red-600">{error}</p>
        ) : products.length === 0 ? (
          <p className="py-8 text-center text-gray-500">No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 text-left text-sm font-medium text-gray-600">
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Price</th>
                  <th className="pb-3 pr-4">Stock</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="py-3 pr-4 font-medium">{product.name}</td>
                    <td className="py-3 pr-4">
                      <span className="badge badge-viewer">
                        {product.category?.name ?? "—"}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      ${Number(product.price).toFixed(2)}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={
                          product.stock < 20 ? "text-red-600" : "text-green-600"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/products/${product.id}`}
                          className="rounded p-1 text-blue-600 hover:bg-blue-50"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        {canManage && (
                          <Link
                            to={`/products/${product.id}/edit`}
                            className="rounded p-1 text-blue-600 hover:bg-blue-50"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                        )}
                        {canDelete && (
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="rounded p-1 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
          <p className="text-sm text-gray-600">
            Showing {products.length} of {total} products (page {page} of{" "}
            {totalPages || 1})
          </p>
          <div className="flex gap-2">
            <button
              className="btn btn-secondary btn-sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              className="btn btn-primary btn-sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}