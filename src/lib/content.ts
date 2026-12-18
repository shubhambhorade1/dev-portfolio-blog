import "server-only";
import { z } from "zod";
import { posts } from "@/content/posts";
import { projects } from "@/content/projects";

export const postSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  date: z.iso.date(),
  category: z.string().min(1),
  readTime: z.string().min(1),
  excerpt: z.string().min(1),
  body: z.string().min(1),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  category: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  stack: z.array(z.string().min(1)),
  repository: z.url(),
  color: z.enum(["sage", "peach", "lilac"]),
  number: z.string().min(1),
});

const validatedPosts = z.array(postSchema).parse(posts);
const validatedProjects = z.array(projectSchema).parse(projects);

export type Post = z.infer<typeof postSchema>;
export type Project = z.infer<typeof projectSchema>;

export function getPosts(query = ""): Post[] {
  const normalized = query.trim().slice(0, 100).toLocaleLowerCase();
  if (!normalized) return [...validatedPosts];
  return validatedPosts.filter((post) =>
    [post.title, post.excerpt, post.category].some((value) => value.toLocaleLowerCase().includes(normalized)),
  );
}

export function getPost(slug: string): Post | undefined {
  return validatedPosts.find((post) => post.slug === slug);
}

export function getProjects(): Project[] {
  return [...validatedProjects];
}

export function getProject(slug: string): Project | undefined {
  return validatedProjects.find((project) => project.slug === slug);
}
