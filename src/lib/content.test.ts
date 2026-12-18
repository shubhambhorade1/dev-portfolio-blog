import { describe, expect, it } from "vitest";
import { getPost, getPosts, postSchema } from "@/lib/content";

describe("content helpers", () => {
  it("returns a post by slug and no result for an unknown slug", () => {
    expect(getPost("small-things-that-scale")?.title).toContain("small things");
    expect(getPost("missing-post")).toBeUndefined();
  });

  it("filters posts case-insensitively and trims the query", () => {
    expect(getPosts("  DESIGN ").map((post) => post.slug)).toContain("notes-from-a-slower-interface");
    expect(getPosts("nothing-matches")).toHaveLength(0);
  });

  it("rejects invalid content entries", () => {
    expect(postSchema.safeParse({ slug: "Bad slug", title: "", date: "yesterday" }).success).toBe(false);
  });
});
