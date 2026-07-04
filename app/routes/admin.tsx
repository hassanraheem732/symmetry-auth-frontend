import { useState } from "react";
import { Users, Key, Plus, Copy, Check, Trash2, Shield, UserCog, User } from "lucide-react";

export default function Admin() {
  const [copiedKey, setCopiedKey] = useState<number | null>(null);

  const users = [
    { id: 1, email: "admin@example.com", role: "ADMIN", status: "Active", joined: "2024-01-15" },
    { id: 2, email: "manager@example.com", role: "MANAGER", status: "Active", joined: "2024-02-20" },
    { id: 3, email: "viewer@example.com", role: "VIEWER", status: "Active", joined: "2024-03-10" },
    { id: 4, email: "inactive@example.com", role: "VIEWER", status: "Inactive", joined: "2024-04-01" },
  ];

  const apiKeys = [
    { id: 1, label: "Production API Key", role: "VIEWER", lastUsed: "2 hours ago", created: "2024-01-15" },
    { id: 2, label: "Test API Key", role: "MANAGER", lastUsed: "5 days ago", created: "2024-02-20" },
    { id: 3, label: "Development Key", role: "ADMIN", lastUsed: "1 week ago", created: "2024-03-10" },
  ];

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "ADMIN":
        return <Shield className="h-4 w-4" />;
      case "MANAGER":
        return <UserCog className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case "ADMIN":
        return "badge-admin";
      case "MANAGER":
        return "badge-manager";
      default:
        return "badge-viewer";
    }
  };

  const handleCopyKey = (id: number) => {
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
        <p className="text-gray-600">Manage users, roles, and API keys</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Users Section */}
        <div className="card">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold">Users</h2>
              <span className="badge badge-viewer">{users.length}</span>
            </div>
            <button className="btn btn-primary btn-sm">
              <Plus className="mr-1 h-4 w-4" />
              Add User
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 text-left text-sm font-medium text-gray-600">
                  <th className="pb-2 pr-4">User</th>
                  <th className="pb-2 pr-4">Role</th>
                  <th className="pb-2 pr-4">Status</th>
                  <th className="pb-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="py-2 pr-4">
                      <div>
                        <p className="font-medium">{user.email}</p>
                        <p className="text-xs text-gray-500">Joined {user.joined}</p>
                      </div>
                    </td>
                    <td className="py-2 pr-4">
                      <span className={`badge ${getRoleBadgeClass(user.role)} flex items-center gap-1`}>
                        {getRoleIcon(user.role)}
                        {user.role}
                      </span>
                    </td>
                    <td className="py-2 pr-4">
                      <span className={`badge ${user.status === "Active" ? "badge-manager" : "badge-viewer"}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-2 text-right">
                      <button className="mr-2 text-blue-600 hover:text-blue-800">
                        <UserCog className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* API Keys Section */}
        <div className="card">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Key className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold">API Keys</h2>
              <span className="badge badge-viewer">{apiKeys.length}</span>
            </div>
            <button className="btn btn-primary btn-sm">
              <Plus className="mr-1 h-4 w-4" />
              Generate Key
            </button>
          </div>

          <div className="space-y-3">
            {apiKeys.map((key) => (
              <div key={key.id} className="rounded-md border border-gray-200 p-3 hover:border-gray-300">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium">{key.label}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                      <span className={`badge ${getRoleBadgeClass(key.role)}`}>
                        {key.role}
                      </span>
                      <span>•</span>
                      <span>Last used: {key.lastUsed}</span>
                      <span>•</span>
                      <span>Created: {key.created}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyKey(key.id)}
                      className="rounded p-1 text-gray-400 hover:text-blue-600"
                    >
                      {copiedKey === key.id ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                    <button className="rounded p-1 text-red-400 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-md bg-yellow-50 p-3 text-sm text-yellow-800">
            <p className="font-medium">⚠️ Security Notice</p>
            <p className="mt-1">API keys have full access. Keep them secure and rotate regularly.</p>
          </div>
        </div>
      </div>

      {/* System Stats */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="card">
          <p className="text-sm text-gray-600">Total Users</p>
          <p className="text-2xl font-bold">{users.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600">Active API Keys</p>
          <p className="text-2xl font-bold">{apiKeys.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600">System Status</p>
          <p className="text-2xl font-bold text-green-600">● Online</p>
        </div>
      </div>
    </div>
  );
}