"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  FaArrowRight,
  FaCalendar,
  FaChevronDown,
  FaChevronUp,
  FaListOl,
} from "react-icons/fa";
import {
  getBlogSlug,
  getBlogSlugFromTitle,
} from "@/app/lib/blogSlug";
import type { WebsiteBlog } from "@/lib/cms";

interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
  children: TableOfContentsItem[];
}

function buildTableOfContentsTree(
  headings: Omit<TableOfContentsItem, "children">[]
) {
  const tree: TableOfContentsItem[] = [];
  const parents: TableOfContentsItem[] = [];

  headings.forEach((heading) => {
    while (parents.length > 0 && parents[parents.length - 1].level >= heading.level) {
      parents.pop();
    }

    const item: TableOfContentsItem = { ...heading, children: [] };
    const siblings = parents.length
      ? parents[parents.length - 1].children
      : tree;
    siblings.push(item);
    parents.push(item);
  });

  return tree;
}

function renderTableOfContentsItems(
  items: TableOfContentsItem[],
  prefix = ""
): React.ReactNode {
  return (
    <ol className="space-y-1.5">
      {items.map((item, index) => {
        const number = `${prefix}${index + 1}`;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                    ? "auto"
                    : "smooth",
                  block: "start",
                });
              }}
              className="inline-flex items-start gap-1.5 rounded-sm text-sm leading-6 text-gray-700 hover:text-[#188A31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#188A31]"
            >
              <span className="shrink-0 font-medium text-[#03C35E]">
                {number}.
              </span>
              <span>{item.title}</span>
            </a>
            {item.children.length > 0 && (
              <div className="pl-4">
                {renderTableOfContentsItems(
                  item.children,
                  `${number}.`
                )}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function flattenTableOfContents(
  items: TableOfContentsItem[]
): TableOfContentsItem[] {
  return items.flatMap((item) => [
    item,
    ...flattenTableOfContents(item.children),
  ]);
}

export default function ManagedBlogDetailPage({
  blogIdentifier,
  citySlug,
  initialBlogs,
}: {
  blogIdentifier: string;
  citySlug?: string;
  initialBlogs: WebsiteBlog[];
}) {
  const blogs = initialBlogs;
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>([]);
  const [isTableOfContentsOpen, setIsTableOfContentsOpen] = useState(true);
  const blogContentRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const blog = blogs.find(
    (post) =>
      getBlogSlug(post) === blogIdentifier ||
      getBlogSlugFromTitle(post.title) === blogIdentifier ||
      `blog-${post.id}` === blogIdentifier ||
      String(post.id) === blogIdentifier
  );
  const blogId = blog?.id;
  const blogParagraph = blog?.paragraph;
  const relatedPosts = useMemo(
    () =>
      blog
        ? blogs
            .filter(
              (post) =>
                post.id !== blog.id &&
                post.categories.some((category) =>
                  blog.categories.includes(category)
                )
            )
            .slice(0, 5)
        : [],
    [blog, blogs]
  );
  const blogListHref = `${citySlug ? `/${citySlug}` : ""}/blog`;
  const blogHref = (post: WebsiteBlog) =>
    citySlug
      ? `/${citySlug}/${getBlogSlug(post)}`
      : `/blog/${getBlogSlug(post)}`;

  useEffect(() => {
    const content = blogContentRef.current;
    if (!content || !blogParagraph) {
      setTableOfContents([]);
      return;
    }

    const usedIds = new Set<string>();
    const headings = Array.from(
      content.querySelectorAll<HTMLElement>("h2, h3, h4")
    ).flatMap((heading) => {
      const title = heading.textContent?.trim();
      if (!title) return [];

      const baseId =
        heading.id ||
        title
          .toLowerCase()
          .normalize("NFKD")
          .replace(/[^\w\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-") ||
        "section";
      let id = baseId;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${baseId}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(id);

      return [{ id, title, level: Number(heading.tagName.slice(1)) }];
    });

    setTableOfContents(buildTableOfContentsTree(headings));
    setIsTableOfContentsOpen(true);
  }, [blogId, blogParagraph]);

  useLayoutEffect(() => {
    const headings = blogContentRef.current?.querySelectorAll<HTMLElement>(
      "h2, h3, h4"
    );
    if (!headings) return;

    flattenTableOfContents(tableOfContents).forEach((item, index) => {
      const heading = headings[index];
      if (heading) heading.id = item.id;
    });
  }, [tableOfContents]);

  useEffect(() => {
    if (!blog) return;

    const canonicalPath = citySlug
      ? `/${citySlug}/${getBlogSlug(blog)}`
      : `/blog/${getBlogSlug(blog)}`;
    if (pathname !== canonicalPath) router.replace(canonicalPath);
  }, [blog, citySlug, pathname, router]);

  return (
    <main className="min-h-screen bg-[#f6f8f7] pb-10 pt-24 sm:pb-12 sm:pt-28 md:pb-16 md:pt-32">
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-8 px-4 xs:px-5 sm:px-8 md:px-10 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] lg:gap-10 lg:px-12 xl:gap-16 xl:px-16">
        <section className="min-w-0">
          {!blog && (
            <div className="rounded-xl border border-gray-100 p-6 text-center">
              <p className="text-gray-600">Blog post not found.</p>
              <Link
                href={blogListHref}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#188A31]"
              >
                Back to blogs <FaArrowRight className="h-3 w-3" />
              </Link>
            </div>
          )}
          {blog && (
            <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm sm:rounded-3xl">
                <div className="relative aspect-[16/9] max-h-[520px] overflow-hidden bg-gray-100 sm:aspect-[16/8]">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 sm:p-7 md:p-9 lg:p-10">
                  <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-500">
                    <span className="font-semibold text-gray-800">
                      {blog.authorName || "Urban Cruise"}
                    </span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gray-300" />
                    <span className="inline-flex items-center gap-2">
                      <FaCalendar className="text-[#03C35E]" />
                      <time dateTime={blog.createdAt}>
                        {new Date(blog.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </time>
                    </span>
                  </div>
                  {blog.categories.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {blog.categories.map((category) => (
                        <span
                          key={category}
                          className="rounded-full bg-[#03C35E]/10 px-3 py-1 text-xs font-medium text-[#188A31]"
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  )}
                  <h1 className="mb-6 text-2xl font-bold leading-tight tracking-tight text-[#172b24] sm:text-3xl md:text-4xl">
                    {blog.title}
                  </h1>
                  {tableOfContents.length > 0 && (
                    <section className="mb-6 rounded-lg border border-gray-300 bg-gray-50 p-4 sm:p-5">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <h2 className="text-lg font-medium text-[#172b24] sm:text-xl">
                          Table of Contents
                        </h2>
                        <button
                          type="button"
                          aria-label={
                            isTableOfContentsOpen
                              ? "Collapse table of contents"
                              : "Expand table of contents"
                          }
                          aria-expanded={isTableOfContentsOpen}
                          aria-controls="blog-table-of-contents"
                          onClick={() =>
                            setIsTableOfContentsOpen((isOpen) => !isOpen)
                          }
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1 rounded-md border border-gray-300 text-gray-600 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#188A31]"
                        >
                          <FaListOl aria-hidden="true" className="h-3.5 w-3.5" />
                          {isTableOfContentsOpen ? (
                            <FaChevronUp aria-hidden="true" className="h-2 w-2" />
                          ) : (
                            <FaChevronDown aria-hidden="true" className="h-2 w-2" />
                          )}
                        </button>
                      </div>
                      <nav
                        id="blog-table-of-contents"
                        aria-label="Table of contents"
                        hidden={!isTableOfContentsOpen}
                      >
                        {renderTableOfContentsItems(tableOfContents)}
                      </nav>
                    </section>
                  )}
                  <div
                    ref={blogContentRef}
                    className="blog-rich-content max-w-none text-sm leading-7 text-gray-700 sm:text-base sm:leading-8"
                    dangerouslySetInnerHTML={{ __html: blog.paragraph }}
                  />
                </div>
            </article>
          )}
        </section>

        <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6 lg:sticky lg:top-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-[#172b24] sm:text-xl">
              Related Posts
            </h2>
            <span className="h-1 w-8 rounded-full bg-[#03C35E]" />
          </div>
          <div className="flex flex-col gap-4">
            {relatedPosts.map((post) => (
              <article
                key={post.id}
                className="group flex items-start gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
              >
                <Link
                  href={blogHref(post)}
                  aria-label={`Read ${post.title}`}
                  className="relative h-[72px] w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100"
                >
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="min-w-0 py-0.5">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#1a1a2e] group-hover:text-[#188A31]">
                    <Link href={blogHref(post)}>{post.title}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-1 text-xs text-gray-500">
                    {post.categories.join(", ")}
                  </p>
                </div>
              </article>
                ))}
            {blog && relatedPosts.length === 0 && (
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm leading-relaxed text-gray-600">
                  No related posts in this category yet.
                </p>
                <Link
                  href={blogListHref}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#188A31]"
                >
                  Explore all blogs <FaArrowRight className="h-3 w-3" />
                </Link>
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
