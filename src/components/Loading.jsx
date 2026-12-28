import { useEffect, useState } from "react";
import Identicon from "./Identicon";

function Loading({ children }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStep((s) => s + 1), 260);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="loading" role="status">
      <Identicon seed={`loading ${step}`} size={48} />
      <p>{children}</p>
    </div>
  );
}

export default Loading;
