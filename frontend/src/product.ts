export const product = {
  id: "aeo-legal",
  name: "AEO Legal",
  purpose: "Contract review, legal evidence and obligations",
} as const;

export async function checkBackend(signal?: AbortSignal): Promise<void> {
  const response = await fetch("/api/v1/info", { signal });
  if (!response.ok) {
    throw new Error(`Backend returned HTTP ${response.status}`);
  }
  const info: unknown = await response.json();
  if (typeof info !== "object" || info === null || !("id" in info) || info.id !== product.id) {
    throw new Error("Backend identity did not match");
  }
}
