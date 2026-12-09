"use client";

import { ReactNode, useEffect, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";

interface WindowWithAnalytics extends Window {
  va?: (event: string, name: string, data?: unknown) => void;
  plausible?: (event: string, options?: { u?: string; props?: Record<string, unknown> }) => void;
  gtag?: (command: "event" | "config" | "set", targetId: string, config?: Record<string, unknown>) => void;
}

function AnalyticsProviderInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
    
    const win = window as WindowWithAnalytics;

    // Vercel Analytics (automático se configurado)
    if (win.va) {
      win.va("pageview", url);
    }

    // Plausible (se configurado)
    if (win.plausible) {
      win.plausible("pageview", { u: url });
    }

    // Google Analytics (se configurado)
    if (win.gtag) {
      win.gtag("event", "page_view", { page_path: url });
    }
  }, [pathname, searchParams]);

  return <>{children}</>;
}

export function AnalyticsProvider({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<>Loading analytics...</>}>
      <AnalyticsProviderInner>{children}</AnalyticsProviderInner>
    </Suspense>
  );
}

export function trackEvent(eventName: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  const win = window as WindowWithAnalytics;

  // Vercel Analytics
  if (win.va) {
    win.va("event", eventName, properties);
  }

  // Plausible
  if (win.plausible) {
    win.plausible(eventName, { props: properties });
  }

  // Google Analytics
  if (win.gtag) {
    win.gtag("event", eventName, properties ?? {});
  }
}

export function trackCVDownload(source: string) {
  trackEvent("cv_download", { source, timestamp: new Date().toISOString() });
}

export function trackContactForm(source: string, role?: string) {
  trackEvent("contact_form_submit", { source, role, timestamp: new Date().toISOString() });
}

export function trackProjectView(projectId: string, projectTitle: string) {
  trackEvent("project_view", { project_id: projectId, project_title: projectTitle });
}

export function trackExternalLinkClick(url: string, label: string) {
  trackEvent("external_link_click", { url, label });
}