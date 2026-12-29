import { useEffect, useState } from "react";

// Sends the text to the backend shortly after the user stops typing
export default function useDetection(text) {
  const [state, setState] = useState({ result: null, error: "", loading: false });

  useEffect(() => {
    if (!text.trim()) {
      setState({ result: null, error: "", loading: false });
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setState((old) => ({ ...old, loading: true }));
      try {
        const response = await fetch("/api/detect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
          signal: controller.signal,
        });
        const data = await response.json();
        if (!response.ok) setState({ result: null, error: data.error, loading: false });
        else setState({ result: data, error: "", loading: false });
      } catch (error) {
        if (error.name === "AbortError") return;
        setState({
          result: null,
          error: "Cannot reach the backend. Start it with: python app.py",
          loading: false,
        });
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [text]);

  return state;
}
