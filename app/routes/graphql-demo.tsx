import { useState } from "react";
import { Play, Loader2, Code, RefreshCw, Save } from "lucide-react";

export default function GraphQLDemo() {
  const [query, setQuery] = useState(`query {
  products(limit: 10) {
    id
    name
    price
    stock
    category {
      id
      name
    }
  }
}`);
  
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"query" | "result">("query");

  const queries = [
    {
      name: "Products List",
      query: `query {
  products(limit: 10) {
    id
    name
    price
    stock
    category {
      id
      name
    }
  }
}`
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
}`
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
}`
    },
    {
      name: "Create Product",
      query: `mutation {
  createProduct(input: {
    name: "New Product"
    price: 99.99
    stock: 50
    categoryId: 1
    description: "This is a new product"
  }) {
    id
    name
    price
  }
}`
    }
  ];

  const executeQuery = async () => {
    setIsLoading(true);
    setActiveTab("result");
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockResponse = {
        data: {
          products: [
            { id: 1, name: "Laptop Pro", price: 1299.99, stock: 45, category: { id: 1, name: "Electronics" } },
            { id: 2, name: "Wireless Mouse", price: 49.99, stock: 120, category: { id: 2, name: "Accessories" } },
            { id: 3, name: "USB-C Cable", price: 19.99, stock: 200, category: { id: 2, name: "Accessories" } },
            { id: 4, name: "Monitor 27\"", price: 349.99, stock: 18, category: { id: 1, name: "Electronics" } },
          ]
        }
      };
      
      setResult(JSON.stringify(mockResponse, null, 2));
    } catch (error) {
      setResult(JSON.stringify({ error: "Failed to execute query" }, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  const loadQuery = (queryStr: string) => {
    setQuery(queryStr);
    setActiveTab("query");
  };

  const formatQuery = () => {
    try {
      const parsed = JSON.parse(query);
      setQuery(JSON.stringify(parsed, null, 2));
    } catch {
      // Not JSON, keep as is
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">GraphQL Demo</h1>
        <p className="text-gray-600">Test and explore your GraphQL API</p>
      </div>

      {/* Quick Query Templates */}
      <div className="mb-6 flex flex-wrap gap-2">
        {queries.map((q, index) => (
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
        {/* Query Editor */}
        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code className="h-4 w-4 text-gray-500" />
              <h3 className="font-semibold">Query Editor</h3>
            </div>
            <div className="flex gap-2">
              <button
                onClick={formatQuery}
                className="rounded p-1 text-gray-500 hover:bg-gray-100"
                title="Format Query"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
              <button
                className="rounded p-1 text-gray-500 hover:bg-gray-100"
                title="Save Query"
              >
                <Save className="h-4 w-4" />
              </button>
            </div>
          </div>

          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            rows={12}
            className="w-full rounded-md border-gray-300 font-mono text-sm shadow-sm focus:border-blue-500 focus:ring-blue-500"
            spellCheck={false}
          />

          <div className="mt-4 flex items-center justify-between">
            <div className="text-xs text-gray-500">
              {query.split('\n').length} lines • {query.length} characters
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

        {/* Results */}
        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold">Response</h3>
            <div className="flex items-center gap-2 text-xs">
              <span className={`h-2 w-2 rounded-full ${isLoading ? "bg-yellow-500 animate-pulse" : "bg-green-500"}`} />
              <span className="text-gray-500">{isLoading ? "Loading..." : "Ready"}</span>
            </div>
          </div>

          <div className="min-h-[300px] overflow-auto rounded-md bg-gray-900 p-4">
            {result ? (
              <pre className="text-sm text-green-400">
                {result}
              </pre>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-gray-500">
                <div className="text-center">
                  <Play className="mx-auto h-8 w-8 text-gray-600" />
                  <p className="mt-2 text-sm">Execute a query to see results</p>
                </div>
              </div>
            )}
          </div>

          {result && (
            <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
              <span>Response time: ~150ms</span>
              <span>Content-Type: application/json</span>
            </div>
          )}
        </div>
      </div>

      {/* GraphQL Info */}
      <div className="mt-6 rounded-md bg-blue-50 p-4 text-sm text-blue-800">
        <p className="font-medium">💡 GraphQL Playground</p>
        <p className="mt-1">
          Use the GraphQL endpoint at <code className="rounded bg-blue-100 px-1 py-0.5">/graphql</code>.
          The API supports queries and mutations with full type safety.
        </p>
      </div>
    </div>
  );
}