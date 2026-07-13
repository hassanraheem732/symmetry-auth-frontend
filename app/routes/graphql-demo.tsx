import { useState } from "react";
import { Play, Loader2, Code, RefreshCw } from "lucide-react";
import { apiClient } from "../lib/api-client";
import { getErrorMessage } from "../lib/http-error";

const QUERY_TEMPLATES = [
  {
    name: "Products List",
    query: `query {
  products(limit: 10) {
    products {
      id
      name
      price
      stock
      category {
        id
        name
      }
    }
    total
    totalPages
  }
}`,
  },
  {
    name: "Single Product",
    query: `query {
  product(id: 1) {
    id
    name
    price
    description
    category {
      name
    }
  }
}`,
  },
  {
    name: "My Profile",
    query: `query {
  me {
    id
    email
    role
    provider
  }
}`,
  },
  {
    name: "Categories",
    query: `query {
  categories {
    id
    name
    slug
  }
}`,
  },
  {
    name: "Create Product",
    query: `mutation {
  createProduct(input: {
    name: "GraphQL Test Product"
    price: 29.99
    stock: 50
    categoryId: 1
    description: "Created via GraphQL demo"
  }) {
    id
    name
    price
  }
}`,
  },
];

interface GraphQLError {
  message: string;
}

interface GraphQLResponse {
  data?: unknown;
  errors?: GraphQLError[];
}

export default function GraphQLDemo() {
  const [query, setQuery] = useState(QUERY_TEMPLATES[0].query);
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [responseTime, setResponseTime] = useState<number | null>(null);

  const executeQuery = async () => {
    setIsLoading(true);
    const start = performance.now();

    try {
      const res = await apiClient.post<GraphQLResponse>("/graphql", { query });
      setResponseTime(Math.round(performance.now() - start));

      if (res.errors) {
        setResult(JSON.stringify({ errors: res.errors }, null, 2));
      } else {
        setResult(JSON.stringify(res.data ?? res, null, 2));
      }
    } catch (error) {
      setResponseTime(Math.round(performance.now() - start));
      setResult(
        JSON.stringify(
          { error: getErrorMessage(error, "Failed to execute query") },
          null,
          2
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const loadQuery = (queryStr: string) => {
    setQuery(queryStr);
    setResult("");
  };

  const formatQuery = () => {
    setQuery(query.trim());
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">GraphQL Demo</h1>
        <p className="text-gray-600">Test and explore your GraphQL API</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {QUERY_TEMPLATES.map((q, index) => (
          <button
            key={index}
            onClick={() => loadQuery(q.query)}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-200"
          >
            {q.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-gray-500" />
              <h3 className="font-semibold">Query Editor</h3>
            </div>
            <button
              onClick={formatQuery}
              className="rounded p-1 text-gray-500 hover:bg-gray-100"
              title="Trim whitespace"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>

          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={14}
            className="w-full rounded-md border-gray-300 font-mono text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
            spellCheck={false}
          />

          <div className="mt-4 flex items-center justify-between">
            <div className="text-xs text-gray-500">
              {query.split("\n").length} lines • {query.length} characters
            </div>
            <button
              onClick={executeQuery}
              disabled={isLoading}
              className="btn btn-primary"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Executing...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Execute Query
                </>
              )}
            </button>
          </div>
        </div>

        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold">Response</h3>
            <div className="flex items-center gap-2 text-xs">
              <span
                className={`h-2 w-2 rounded-full ${
                  isLoading ? "bg-yellow-500 animate-pulse" : "bg-green-500"
                }`}
              />
              <span className="text-gray-500">
                {isLoading ? "Loading..." : "Ready"}
              </span>
            </div>
          </div>

          <div className="min-h-[300px] overflow-auto rounded-md bg-gray-900 p-4">
            {result ? (
              <pre className="text-sm text-green-400">{result}</pre>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-gray-500">
                <div className="text-center">
                  <Play className="mx-auto h-8 w-8 text-gray-600" />
                  <p className="mt-2 text-sm">
                    Execute a query to see results
                  </p>
                </div>
              </div>
            )}
          </div>

          {result && responseTime !== null && (
            <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
              <span>Response time: ~{responseTime}ms</span>
              <span>Content-Type: application/json</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-md bg-blue-50 p-4 text-sm text-blue-800">
        <p className="font-medium">💡 GraphQL Playground</p>
        <p className="mt-1">
          Live endpoint at{" "}
          <code className="rounded bg-blue-100 px-1 py-0.5">/graphql</code>.
          Requests are authenticated with your current login session.
        </p>
      </div>
    </div>
  );
}