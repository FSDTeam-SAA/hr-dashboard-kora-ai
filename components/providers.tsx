"use client";
import { SessionProvider } from "next-auth/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            // 4xx (no capability, out of scope, not found) will not change on retry.
            retry: (count, error) => {
              const status = (error as { response?: { status?: number } })
                ?.response?.status;
              return count < 1 && !(status && status >= 400 && status < 500);
            },
          },
        },
      })
  );

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster
          theme="dark"
          position="top-right"
          toastOptions={{
            style: {
              background: "#11161e",
              border: "1px solid #303947",
              color: "#e2e8f0",
            },
          }}
        />
      </QueryClientProvider>
    </SessionProvider>
  );
}
