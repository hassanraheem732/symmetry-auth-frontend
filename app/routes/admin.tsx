import { useState, useEffect } from "react";
import {
  Users,
  Key,
  Plus,
  Copy,
  Check,
  Trash2,
  Shield,
  UserCog,
  User,
  Activity,
  Tag,
} from "lucide-react";
import { apiClient } from "../lib/api-client";
import { getErrorMessage } from "../lib/http-error";

interface AppUser {
  id: number;
  email: string;
  role: "ADMIN" | "MANAGER" | "VIEWER";
  createdAt: string;
}

interface ApiKey {
  id: number;
  label: string;
  role: string;
  lastUsedAt: string | null;
  createdAt: string;
  revokedAt: string | null;
}

interface UsersResponse {
  users: AppUser[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

interface ApiKeysResponse {
  apiKeys: ApiKey[];
  count: number;
}

interface GeneratedKey {
  id: number;
  label: string;
  role: string;
  apiKey: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

interface SystemStats {
  users: {
    total: number;
    byRole: { role: string; count: number }[];
  };
  sessions: {
    active: number;
  };
  apiKeys: {
    total: number;
    active: number;
  };
}

interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export default function Admin() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [isLoadingKeys, setIsLoadingKeys] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [copiedKey, setCopiedKey] = useState<number | null>(null);
  const [generatedKey, setGeneratedKey] = useState<GeneratedKey | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const [stats, setStats] = useState<SystemStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  const loadCategories = () => {
    setIsLoadingCategories(true);
    apiClient
      .get<ApiEnvelope<{ categories: Category[] }>>("/api/categories")
      .then((res) => setCategories(res.data.categories))
      .catch(() => {})
      .finally(() => setIsLoadingCategories(false));
  };

  const handleAddCategory = async () => {
    const name = prompt("Enter category name:");
    if (!name) return;
    setIsAddingCategory(true);
    try {
      await apiClient.post("/api/categories", { name });
      loadCategories();
    } catch (err) {
      alert(getErrorMessage(err, "Failed to create category (MANAGER+ required)."));
    } finally {
      setIsAddingCategory(false);
    }
  };

  const handleDeleteCategory = async (id: number) => {
    if (!confirm("Delete this category?")) return;
    try {
      await apiClient.delete(`/api/categories/${id}`);
      loadCategories();
    } catch {
      alert("Failed to delete category (ADMIN required).");
    }
  };

  const loadStats = () => {
    setIsLoadingStats(true);
    apiClient
      .get<ApiEnvelope<SystemStats>>("/admin/stats")
      .then((res) => setStats(res.data))
      .catch(() => {})
      .finally(() => setIsLoadingStats(false));
  };

  const loadUsers = () => {
    setIsLoadingUsers(true);
    apiClient
      .get<ApiEnvelope<UsersResponse>>("/admin/users")
      .then((res) => setUsers(res.data.users))
      .catch(() => setError("Failed to load users."))
      .finally(() => setIsLoadingUsers(false));
  };

  const loadApiKeys = () => {
    setIsLoadingKeys(true);
    apiClient
      .get<ApiEnvelope<ApiKeysResponse>>("/admin/api-keys")
      .then((res) => setApiKeys(res.data.apiKeys))
      .catch(() => setError("Failed to load API keys."))
      .finally(() => setIsLoadingKeys(false));
  };

  useEffect(() => {
    loadUsers();
    loadApiKeys();
    loadStats();
    loadCategories();
  }, []);

  const handleRoleChange = async (userId: number, newRole: string) => {
    try {
      await apiClient.patch(`/admin/users/${userId}/role`, { role: newRole });
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: newRole as AppUser["role"] } : u))
      );
    } catch (err) {
      alert(
        getErrorMessage(err, "Failed to update role (you can't change your own role).")
      );
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!confirm("Deactivate this user?")) return;
    try {
      await apiClient.delete(`/admin/users/${userId}`);
      loadUsers();
    } catch (err) {
      alert(
        getErrorMessage(err, "Failed to delete user (you can't delete your own account).")
      );
    }
  };

  const handleGenerateKey = async () => {
    const label = prompt("Enter a label for this API key (e.g. 'Production Key'):");
    if (!label) return;
    const role = prompt("Role for this key (VIEWER, MANAGER, or ADMIN):", "VIEWER");
    if (!role) return;

    setIsGenerating(true);
    try {
      const res = await apiClient.post<ApiEnvelope<GeneratedKey>>("/admin/api-keys", {
        label,
        role,
      });
      setGeneratedKey(res.data);
      loadApiKeys();
    } catch (err) {
      alert(getErrorMessage(err, "Failed to generate API key."));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRevokeKey = async (keyId: number) => {
    if (!confirm("Revoke this API key? This cannot be undone.")) return;
    try {
      await apiClient.delete(`/admin/api-keys/${keyId}`);
      loadApiKeys();
    } catch {
      alert("Failed to revoke API key.");
    }
  };

  const handleCopyKey = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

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

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
        <p className="text-gray-600">Manage users, roles, and API keys</p>
      </div>

      {error && (
        <div className="mb-6 rounded-md bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {generatedKey && (
        <div className="mb-6 rounded-md border border-yellow-300 bg-yellow-50 p-4">
          <p className="font-medium text-yellow-800">
            ⚠️ Save this API key now — it will not be shown again!
          </p>
          <div className="mt-2 flex items-center gap-2">
            <code className="flex-1 break-all rounded bg-white p-2 text-sm">
              {generatedKey.apiKey}
            </code>
            <button
              onClick={() => handleCopyKey(generatedKey.apiKey, -1)}
              className="rounded p-2 text-gray-600 hover:bg-gray-100"
            >
              {copiedKey === -1 ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
            <button
              onClick={() => setGeneratedKey(null)}
              className="btn btn-secondary btn-sm"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Users Section */}
        <div className="card">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold">Users</h2>
              <span className="badge badge-viewer">{users.length}</span>
            </div>
          </div>

          {isLoadingUsers ? (
            <p className="py-4 text-center text-gray-500">Loading users...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-sm font-medium text-gray-600">
                    <th className="pb-2 pr-4">User</th>
                    <th className="pb-2 pr-4">Role</th>
                    <th className="pb-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className="py-2 pr-4">
                        <div>
                          <p className="font-medium">{user.email}</p>
                          <p className="text-xs text-gray-500">
                            Joined {new Date(user.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </td>
                      <td className="py-2 pr-4">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user.id, e.target.value)}
                          className={`badge ${getRoleBadgeClass(user.role)} cursor-pointer border-0`}
                        >
                          <option value="VIEWER">VIEWER</option>
                          <option value="MANAGER">MANAGER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      </td>
                      <td className="py-2 text-right">
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* API Keys Section */}
        <div className="card">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Key className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold">API Keys</h2>
              <span className="badge badge-viewer">{apiKeys.length}</span>
            </div>
            <button
              onClick={handleGenerateKey}
              disabled={isGenerating}
              className="btn btn-primary btn-sm"
            >
              <Plus className="mr-1 h-4 w-4" />
              Generate Key
            </button>
          </div>

          {isLoadingKeys ? (
            <p className="py-4 text-center text-gray-500">Loading API keys...</p>
          ) : apiKeys.length === 0 ? (
            <p className="py-4 text-center text-gray-500">No API keys yet.</p>
          ) : (
            <div className="space-y-3">
              {apiKeys.map((key) => (
                <div
                  key={key.id}
                  className="rounded-md border border-gray-200 p-3 hover:border-gray-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium">{key.label}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                        <span className={`badge ${getRoleBadgeClass(key.role)}`}>
                          {key.role}
                        </span>
                        <span>•</span>
                        <span>
                          Last used:{" "}
                          {key.lastUsedAt
                            ? new Date(key.lastUsedAt).toLocaleDateString()
                            : "Never"}
                        </span>
                        <span>•</span>
                        <span>
                          Created: {new Date(key.createdAt).toLocaleDateString()}
                        </span>
                        {key.revokedAt && (
                          <span className="font-medium text-red-600">Revoked</span>
                        )}
                      </div>
                    </div>
                    {!key.revokedAt && (
                      <button
                        onClick={() => handleRevokeKey(key.id)}
                        className="rounded p-1 text-red-400 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 rounded-md bg-yellow-50 p-3 text-sm text-yellow-800">
            <p className="font-medium">⚠️ Security Notice</p>
            <p className="mt-1">
              API keys have full access. Keep them secure and rotate regularly.
            </p>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="mt-6 card">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tag className="h-5 w-5 text-gray-600" />
            <h2 className="text-lg font-semibold">Categories</h2>
            <span className="badge badge-viewer">{categories.length}</span>
          </div>
          <button
            onClick={handleAddCategory}
            disabled={isAddingCategory}
            className="btn btn-primary btn-sm"
          >
            <Plus className="mr-1 h-4 w-4" />
            Add Category
          </button>
        </div>

        {isLoadingCategories ? (
          <p className="py-4 text-center text-gray-500">Loading categories...</p>
        ) : categories.length === 0 ? (
          <p className="py-4 text-center text-gray-500">No categories yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 text-sm"
              >
                <span>{cat.name}</span>
                <button
                  onClick={() => handleDeleteCategory(cat.id)}
                  className="text-red-400 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* System Stats */}
      <div className="mt-6">
        <div className="mb-4 flex items-center gap-2">
          <Activity className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg font-semibold">System Stats</h2>
        </div>

        {isLoadingStats ? (
          <p className="text-gray-500">Loading stats...</p>
        ) : !stats ? (
          <p className="text-gray-500">Stats unavailable.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            <div className="card">
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="mt-1 text-2xl font-bold">{stats.users.total}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {stats.users.byRole.map((r) => (
                  <span
                    key={r.role}
                    className={`badge ${getRoleBadgeClass(r.role)}`}
                  >
                    {r.role}: {r.count}
                  </span>
                ))}
              </div>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600">Active Sessions</p>
              <p className="mt-1 text-2xl font-bold">{stats.sessions.active}</p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600">API Keys</p>
              <p className="mt-1 text-2xl font-bold">
                {stats.apiKeys.active} / {stats.apiKeys.total}
              </p>
              <p className="mt-1 text-xs text-gray-500">active / total</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}