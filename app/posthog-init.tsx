"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

let didInit = false;

export default function PostHogInit() {
  useEffect(() => {
    if (didInit) return;
    didInit = true;

    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
    if (!key || !host) return;

    posthog.init(key, { api_host: host, capture_pageview: false });
    posthog.capture("waitlist_page_viewed");
  }, []);

  return null;
}
