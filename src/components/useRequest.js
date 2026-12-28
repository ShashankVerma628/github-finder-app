import { useCallback, useEffect, useRef } from "react";
import { isCancelled } from "./context/GithubActions";

// Runs one request at a time. Starting a new one, or leaving the page, cancels
// the old one so a slow reply can't overwrite newer results.
function useRequest() {
  const current = useRef(null);

  const cancel = useCallback(() => current.current?.abort(), []);

  const run = useCallback(
    async (request, onDone, onError) => {
      cancel();
      const controller = new AbortController();
      current.current = controller;
      try {
        const result = await request(controller.signal);
        if (!controller.signal.aborted) onDone(result);
      } catch (error) {
        if (!controller.signal.aborted && !isCancelled(error)) onError(error);
      }
    },
    [cancel]
  );

  useEffect(() => cancel, [cancel]);

  return { run, cancel };
}

export default useRequest;
