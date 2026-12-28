import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// New pages start at the top. Back and forward keep the browser's own position.
function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === "PUSH") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
}

export default ScrollToTop;
