import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { withBasePath } from "../src/lib/asset-path.ts";

describe("withBasePath", () => {
  it("keeps root-relative asset paths unchanged when basePath is empty or root", () => {
    assert.equal(withBasePath("/images/hero-team.jpg", ""), "/images/hero-team.jpg");
    assert.equal(withBasePath("/assets/portfolio/moneflo.png", "/"), "/assets/portfolio/moneflo.png");
  });

  it("prefixes root-relative public paths with GitHub Pages repo basePath", () => {
    assert.equal(
      withBasePath("/images/hero-team.jpg", "/NalarDigital"),
      "/NalarDigital/images/hero-team.jpg"
    );
    assert.equal(
      withBasePath("/assets/portfolio/moneflo.png", "/NalarDigital/"),
      "/NalarDigital/assets/portfolio/moneflo.png"
    );
  });

  it("does not double-prefix paths that already include basePath", () => {
    assert.equal(
      withBasePath("/NalarDigital/images/hero-team.jpg", "/NalarDigital"),
      "/NalarDigital/images/hero-team.jpg"
    );
  });

  it("leaves external URLs, data URLs, and hashes untouched", () => {
    assert.equal(
      withBasePath("https://example.com/img.png", "/NalarDigital"),
      "https://example.com/img.png"
    );
    assert.equal(
      withBasePath("data:image/png;base64,abc", "/NalarDigital"),
      "data:image/png;base64,abc"
    );
    assert.equal(withBasePath("#portfolio", "/NalarDigital"), "#portfolio");
  });
});
