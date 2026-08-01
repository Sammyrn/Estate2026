import { useEffect } from "react";
import { SITE_NAME } from "../config";

// Sets the browser tab title per page. Note: this only affects what's shown
// in the browser tab/history, not what search engines or WhatsApp/social
// link previews show — those read meta tags at request time, before any
// JavaScript runs, so they always see the same static index.html. Getting
// real per-listing previews needs server-side rendering or a prerender step
// (e.g. migrating to Next.js), which is a bigger change than this hook.
const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    return () => {
      document.title = SITE_NAME;
    };
  }, [title]);
};

export default usePageTitle;
