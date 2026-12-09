"use client";

import { ReactNode } from "react";
import { ThemeProvider } from "./ThemeProvider";
import { AnalyticsProvider } from "./AnalyticsProvider";
import { Toaster } from "sonner";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AnalyticsProvider>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            classNames: {
              toast: "bg-[var(--bg-card)] border border-[var(--border-default)] text-[var(--fg-primary)]",
              description: "text-[var(--fg-secondary)]",
              actionButton: "bg-[var(--accent-primary)] text-[var(--fg-inverse)]",
              closeButton: "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]",
            },
          }}
        />
      </AnalyticsProvider>
    </ThemeProvider>
  );
}