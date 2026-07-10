import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useNavigation,
} from "react-router";
import type { LinksFunction } from "react-router";
import { Toaster } from "sonner";
import { AuthProvider } from "./hooks/auth-context";
import "./app.css";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout ({ children }: { children: React.ReactNode}) {
    const navigation = useNavigation();
    const isLoading = navigation.state === "loading";
    
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=divce-width, initial-scale=1"/>
                <Meta/>
                <Links/>
            </head>
            <body className="min-h-screen bg-gray-50 font-sans antialiased">
                {isLoading &&(
                    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-blue-600 animate_pluse" />
                )}
                {children}
                <Toaster position="top-right" richColors />
                <ScrollRestoration/>
                <Scripts/>
            </body>
        </html>
    );
}
export default function App() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  );
}