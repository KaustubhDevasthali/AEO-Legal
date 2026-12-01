import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

import { App } from "../src/App";
import { checkBackend } from "../src/product";

afterEach(() => vi.unstubAllGlobals());

test("renders the product and initial API status", () => {
  const html = renderToStaticMarkup(<App />);

  expect(html).toContain("<h1>AEO Legal</h1>");
  expect(html).toContain('role="status"');
  expect(html).toContain("Checking API connection");
});

test("accepts the matching backend", async () => {
  const fetchMock = vi.fn().mockResolvedValue(Response.json({ id: "aeo-legal" }));
  vi.stubGlobal("fetch", fetchMock);

  await expect(checkBackend()).resolves.toBeUndefined();
  expect(fetchMock).toHaveBeenCalledWith("/api/v1/info", { signal: undefined });
});

test("rejects a different product's backend", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ id: "different-product" })));

  await expect(checkBackend()).rejects.toThrow("Backend identity did not match");
});

test("rejects an unsuccessful API response", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 503 })));

  await expect(checkBackend()).rejects.toThrow("Backend returned HTTP 503");
});
