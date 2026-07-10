import { useEffect, useState } from "react";
import { Package, ShoppingBag } from "lucide-react";
import { apiClient } from "../lib/api-client";

interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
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
      .catch((err: any) => {
        if (err?.response?.status === 403) {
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
      )}
    </div>
  );
}