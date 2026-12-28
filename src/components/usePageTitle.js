import { useEffect } from "react";

function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} - GitHub Finder` : "GitHub Finder";
  }, [title]);
}

export default usePageTitle;
