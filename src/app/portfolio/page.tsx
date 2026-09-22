"use client";

import { useEffect } from "react";
import Home from "../page";

export default function PortfolioAliasPage() {
  useEffect(() => {
    // Automatically redirect /portfolio/ to the root site /
    if (typeof window !== "undefined" && window.location.pathname.startsWith("/portfolio")) {
      window.location.replace("/");
    }
  }, []);

  return <Home />;
}
