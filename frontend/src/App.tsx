import { useEffect, useState } from "react";

import { checkBackend, product } from "./product";

type Connection = "checking" | "connected" | "unavailable";

const labels: Record<Connection, string> = {
  checking: "Checking API connection…",
  connected: "API connected",
  unavailable: "API unavailable",
};

export function App() {
  const [connection, setConnection] = useState<Connection>("checking");

  useEffect(() => {
    const controller = new AbortController();
    checkBackend(controller.signal).then(
      () => {
        if (!controller.signal.aborted) setConnection("connected");
      },
      () => {
        if (!controller.signal.aborted) setConnection("unavailable");
      },
    );
    return () => controller.abort();
  }, []);

  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.purpose}</p>
      <p className="status" role="status">{labels[connection]}</p>
    </main>
  );
}
