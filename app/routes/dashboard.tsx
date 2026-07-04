import { Package, Users, ShoppingBag, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { name: "Total Products", value: "156", icon: Package, change: "+12%" },
    { name: "Categories", value: "8", icon: ShoppingBag, change: "+2" },
    { name: "Total Users", value: "2,451", icon: Users, change: "+18%" },
    { name: "Revenue", value: "$45,231", icon: TrendingUp, change: "+23%" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back to your dashboard</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                  <Icon className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm text-green-600">{stat.change}</span>
                <span className="text-sm text-gray-600"> from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="mt-8 card">
        <h2 className="mb-4 text-lg font-semibold">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <p className="font-medium">New product added</p>
              <p className="text-sm text-gray-600">Product XYZ was added to catalog</p>
            </div>
            <span className="text-sm text-gray-500">2 hours ago</span>
          </div>
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <p className="font-medium">User registered</p>
              <p className="text-sm text-gray-600">New user john@example.com</p>
            </div>
            <span className="text-sm text-gray-500">5 hours ago</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Order placed</p>
              <p className="text-sm text-gray-600">Order #12345 was placed</p>
            </div>
            <span className="text-sm text-gray-500">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}