import { useEffect, useState } from "react";
import {
  getMarketingParams,
  type MarketingParams,
} from "@/lib/navigation/link-params";

const NO_PARAMS: MarketingParams = new Map();

/**
 * The landing page's marketing params. Read once: client-side navigations drop
 * the query string, and the nav and footer stay mounted across them.
 */
export function useMarketingParams(): MarketingParams {
  const [params, setParams] = useState(NO_PARAMS);
  useEffect(() => {
    setParams(getMarketingParams(window.location.href, document.referrer));
  }, []);
  return params;
}
