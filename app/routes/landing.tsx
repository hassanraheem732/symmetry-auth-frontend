import { Link } from "react-router";
import { Shield, Lock, Users, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">Auth Platform</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="btn btn-outline"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn btn-primary"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Enterprise-grade
            <span className="block text-blue-600">Authentication Platform</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600">
            Secure, scalable, and production-ready authentication solution
            with support for multiple auth providers and RBAC.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link to="/register" className="btn btn-primary text-lg px-8 py-3">
              Start Building
            </Link>
            <Link to="/login" className="btn btn-outline text-lg px-8 py-3">
              Sign In
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid gap-8 md:grid-cols-3">
          <div className="card text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Multi-Auth Support</h3>
            <p className="mt-2 text-sm text-gray-600">
              Email/password, Google OAuth, GitHub OAuth, JWT, and API keys
            </p>
          </div>

          <div className="card text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">RBAC</h3>
            <p className="mt-2 text-sm text-gray-600">
              Role-based access control with ADMIN, MANAGER, and VIEWER roles
            </p>
          </div>

          <div className="card text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">GraphQL + REST</h3>
            <p className="mt-2 text-sm text-gray-600">
              Full GraphQL API with REST endpoints for maximum flexibility
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          Symmetry Group — Engineering Task Assignment
        </div>
      </footer>
    </div>
  );
} 