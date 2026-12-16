import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const DIR = path.join(process.cwd(), "markdown/blog");

export interface Story {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  photo: string;
  author: string;
  /** What it is about, in a word or two. */
  topic: string;
}

function read(slug: string) {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, `${slug}.mdx`), "utf8"));
  const story: Story = {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    // YAML turns an unquoted date into a Date object.
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date),
    photo: data.photo,
    author: data.author ?? "OCRSS Team",
    topic: data.topic ?? "Story",
  };
  return { story, content };
}

const slugs = () => fs.readdirSync(DIR).filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, ""));

/** Newest first. */
export const getStories = (): Story[] =>
  slugs().map((s) => read(s).story).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

/** The story with its body as HTML, or null when there is no such file. */
export async function getStory(slug: string) {
  if (!slugs().includes(slug)) return null;
  const { story, content } = read(slug);
  // The page prints the title itself, so a repeated title at the top of the file is dropped.
  const body = await remark().use(html).process(content.replace(/^\s*# [^\n]*\n/, ""));
  return { ...story, html: body.toString() };
}
