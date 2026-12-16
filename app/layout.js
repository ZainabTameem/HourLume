
"use client";

import "./globals.css";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Header from "./components/header";
import Navbar from "./components/Navbar";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <AuthProvider>
          <PageContent>{children}</PageContent>
        </AuthProvider>
      </body>
    </html>
  );
}

function PageContent({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();

  // Public routes
  const isPublicRoute =
    pathname === "/" ||
    pathname === "/auth" ||
    pathname.startsWith("/auth/");

  // Handle authentication-based navigation
  useEffect(() => {
    if (loading) return;

    // Prevent unauthorized access to protected pages
    if (!user && !isPublicRoute) {
      router.replace("/auth/login");
    }

    // Redirect authenticated users to View Shifts
    else if (user && isPublicRoute) {
      router.replace("/view");
    }
  }, [user, loading, isPublicRoute, router]);

  // Prevent incorrect pages from appearing
  // while checking authentication or redirecting
  if (
    loading ||
    (!user && !isPublicRoute) ||
    (user && isPublicRoute)
  ) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600">Loading...</p>
      </div>
    );
  }

  const hideHeader = pathname === "/";
  const hideNavbar =
    pathname === "/" || pathname.startsWith("/auth");

  return (
    <>
      {/* Fixed Header (visible on all pages except root) */}
      {!hideHeader && (
        <div className="fixed top-0 left-0 w-full">
          <Header />

          {/* Fixed Navbar (only on non-auth pages) */}
          {!hideNavbar && (
            <div className="w-full max-w-6xl mx-auto mt-4 px-4">
              <Navbar />
            </div>
          )}
        </div>
      )}

      {/* Main page content */}
      <main
        className={`mx-auto max-w-6xl px-4 py-8 ${
          !hideHeader
            ? !hideNavbar
              ? "pt-[128px]"
              : "pt-[64px]"
            : ""
        }`}
      >
        {children}
      </main>
    </>
  );
}
