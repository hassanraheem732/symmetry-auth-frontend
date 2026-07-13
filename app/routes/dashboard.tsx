import { useEffect, useState } from "react";
import type { AxiosError } from "axios";
import { Package, ShoppingBag, TrendingUp } from "lucide-react";
import { apiClient } from "../lib/api-client";

interface TopProduct {
  id: number;
  name: string;
  price: string | number;
  stock: number;
}

interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  topProducts: TopProduct[];
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPermissionError, setIsPermissionError] = useState(false);

  useEffect(() => {
    apiClient
      .get<DashboardStats>("/api/products/dashboard/stats", {
        skipErrorToast: true,
      })
      .then((data) => setStats(data))
      .catch((err: unknown) => {
        const axiosErr = err as AxiosError;
        if (axiosErr?.response?.status === 403) {
          setIsPermissionError(true);
          setError("Dashboard stats are available to Managers and Admins only.");
        } else {
          setError("Failed to load dashboard stats.");
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  const cards = stats
    ? [
        {
          name: "Total Products",
          value: stats.totalProducts.toLocaleString(),
          icon: Package,
        },
        {
          name: "Categories",
          value: stats.totalCategories.toLocaleString(),
          icon: ShoppingBag,
        },
      ]
    : [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back to your dashboard</p>
      </div>

      {isLoading ? (
        <p className="text-gray-500">Loading stats...</p>
      ) : error ? (
        isPermissionError ? (
          <div className="rounded-md bg-blue-50 p-4 text-sm text-blue-800">
            {error}
          </div>
        ) : (
          <p className="text-red-600">{error}</p>
        )
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {cards.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.name} className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        {stat.name}
                      </p>
                      <p className="mt-2 text-3xl font-bold text-gray-900">
                        {stat.value}
                      </p>
                    </div>
                    <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Top Products */}
          <div className="mt-8 card">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold">Top Products by Stock</h2>
            </div>

            {!stats?.topProducts || stats.topProducts.length === 0 ? (
              <p className="text-sm text-gray-500">No products yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 text-left text-sm font-medium text-gray-600">
                      <th className="pb-2 pr-4">Name</th>
                      <th className="pb-2 pr-4">Price</th>
                      <th className="pb-2">Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {stats.topProducts.map((product) => (
                      <tr key={product.id}>
                        <td className="py-2 pr-4 font-medium">{product.name}</td>
                        <td className="py-2 pr-4">
                          ${Number(product.price).toFixed(2)}
                        </td>
                        <td className="py-2">{product.stock}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}