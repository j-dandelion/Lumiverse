import { expect, test } from "bun:test";
import { docsRoutes } from "./docs.routes";

test("catalog adds searchable guide text while keeping document links", async () => {
  const response = await docsRoutes.request("/catalog");
  expect(response.status).toBe(200);
  const catalog = await response.json() as Array<{ path: string; title: string; searchText: string }>;
  const home = catalog.find((entry) => entry.path === "index.md");
  expect(home?.title).toBeTruthy();
  expect(home?.searchText).toContain("made for roleplay, storytelling and conversation");
  expect(home?.searchText).not.toContain("](getting-started/");

  const key = Buffer.from("index.md").toString("base64url");
  const document = await docsRoutes.request("/file/" + key);
  expect(document.status).toBe(200);
  expect(await document.text()).toContain("made for roleplay, storytelling and conversation");
});

test("Korean catalog and documents follow the requested language", async () => {
  const catalogResponse = await docsRoutes.request("/catalog?lang=ko-KR");
  expect(catalogResponse.status).toBe(200);
  const catalog = await catalogResponse.json() as Array<{ path: string; title: string; searchText: string }>;
  const home = catalog.find((entry) => entry.path === "index.md");
  expect(home?.searchText).toMatch(/[가-힣]/);
  expect(new Set(catalog.map((entry) => entry.path)).size).toBe(catalog.length);

  const key = Buffer.from("index.md").toString("base64url");
  const korean = await docsRoutes.request(`/file/${key}?lang=ko`);
  expect(korean.status).toBe(200);
  expect(await korean.text()).toMatch(/[가-힣]/);
  const english = await docsRoutes.request(`/file/${key}?lang=fr`);
  expect(await english.text()).toContain("made for roleplay, storytelling and conversation");
});

test("untranslated guide assets fall back to the original document tree", async () => {
  const key = Buffer.from("assets/examples/regex-actions/scene-card-action.json").toString("base64url");
  const korean = await docsRoutes.request(`/file/${key}?lang=ko`);
  const english = await docsRoutes.request(`/file/${key}`);
  expect(korean.status).toBe(200);
  expect(await korean.text()).toBe(await english.text());
});

test("language selection preserves document path confinement", async () => {
  const key = Buffer.from("../zensical.toml").toString("base64url");
  for (const language of ["en", "ko", "ko-KR"]) {
    const response = await docsRoutes.request(`/file/${key}?lang=${language}`);
    expect(response.status).toBe(400);
  }
  const missing = Buffer.from("missing-guide.md").toString("base64url");
  expect((await docsRoutes.request(`/file/${missing}?lang=ko`)).status).toBe(404);
});

test("First steps is listed right before Find your way around, in English and Korean", async () => {
  for (const query of ["", "?lang=ko"]) {
    const catalog = await (await docsRoutes.request("/catalog" + query)).json() as Array<{ path: string; title: string }>;
    const paths = catalog.map((entry) => entry.path);
    const firstSteps = paths.indexOf("getting-started/first-steps.md");
    expect(firstSteps).toBeGreaterThanOrEqual(0);
    expect(paths[firstSteps + 1]).toBe("getting-started/interface-overview.md");

    // Every other entry keeps its title order.
    const rest = catalog.filter((entry) => entry.path !== "getting-started/first-steps.md");
    const sorted = [...rest].sort((a, b) => query ? a.title.localeCompare(b.title, "ko") : a.title.localeCompare(b.title));
    expect(rest.map((entry) => entry.path)).toEqual(sorted.map((entry) => entry.path));
  }
});
