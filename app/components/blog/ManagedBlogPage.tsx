"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaArrowRight, FaCalendar } from "react-icons/fa";
import ComingSoon from "@/app/coming-soon";
import HeroSelector from "@/app/components/HeroSelector";
import { getBlogSlug } from "@/app/lib/blogSlug";
import OurTrustedPartner from "@/app/components/ourtrustedpartner/OurTrustedPartner";
import VehicleRentalServiceInIndiaSelector from "@/app/components/VehicleRentalServiceInIndiaSelector";
import type { WebsiteBlog, WebsiteBlogsResponse } from "@/lib/cms";

const POSTS_PER_PAGE = 8;

export default function ManagedBlogPage({
  location,
  citySlug,
  initialData,
}: {
  location: string;
  citySlug?: string;
  initialData: WebsiteBlogsResponse;
}) {
  const data = initialData;
  const [currentPage, setCurrentPage] = useState(1);

  if (data.blogs.length === 0) return <ComingSoon />;

  const recentPosts = data.blogs.slice(0, 5);
  const pageCount = Math.ceil(data.blogs.length / POSTS_PER_PAGE);
  const pagePosts = data.blogs.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );
  const blogDetailHref = (post: WebsiteBlog) =>
    citySlug
      ? `/${citySlug}/${getBlogSlug(post)}`
      : `/blog/${getBlogSlug(post)}`;
  const heroContent = data.hero ?? {
    eyebrow: `Urban Cruise Blog${location ? ` · ${location}` : ""}`,
    title: "Stories, tips &",
    titleHighlight: "",
    description: "Explore travel ideas and practical guides from Urban Cruise.",
  };

  return (
    <div className="min-h-screen bg-white">
      <HeroSelector content={heroContent} />

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 xs:px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          {data.blogs.length === 0 && (
            <p className="py-12 text-center text-gray-500">No published blog posts yet.</p>
          )}
          <div className="mx-auto grid items-start gap-10 sm:gap-12 md:gap-14 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)] lg:gap-10 xl:gap-16">
            <div className="flex min-w-0 flex-col gap-6">
              {pagePosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-shadow duration-300 hover:shadow-lg md:min-h-[300px] md:flex-row"
                >
                  <div className="relative h-40 shrink-0 bg-gray-100 sm:h-48 md:h-auto md:w-[44%]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:mb-3 sm:text-sm">
                      <span className="font-medium text-gray-700">
                        {post.authorName || "Urban Cruise"}
                      </span>
                      <FaCalendar className="text-[#03C35E]" />
                      <time dateTime={post.createdAt}>
                        {new Date(post.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </time>
                    </div>
                    <div className="mb-2 flex flex-wrap gap-1.5 sm:mb-3">
                      {post.categories.map((category) => (
                        <span
                          key={category}
                          className="rounded-full bg-[#03C35E]/10 px-3 py-1 text-xs text-[#188A31]"
                        >
                          {category}
                        </span>
                      ))}
                      {pageCount > 1 && (
                        <nav
                      aria-label="Blog pagination"
                      className="flex flex-wrap items-center justify-center gap-2 pt-4"
                        >
                      <button
                        type="button"
                        onClick={() => setCurrentPage((page) => page - 1)}
                        disabled={currentPage === 1}
                        className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[#03C35E] hover:text-[#188A31] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Previous
                      </button>
                      {Array.from({ length: pageCount }, (_, index) => {
                        const page = index + 1;
                        return (
                          <button
                            key={page}
                            type="button"
                            onClick={() => setCurrentPage(page)}
                            aria-label={`Go to page ${page}`}
                            aria-current={currentPage === page ? "page" : undefined}
                            className={`h-10 min-w-10 rounded-full px-3 text-sm font-medium transition-colors ${
                              currentPage === page
                                ? "bg-[#03C35E] text-white"
                                : "border border-gray-200 text-gray-700 hover:border-[#03C35E] hover:text-[#188A31]"
                            }`}
                          >
                            {page}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => setCurrentPage((page) => page + 1)}
                        disabled={currentPage === pageCount}
                        className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[#03C35E] hover:text-[#188A31] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Next
                      </button>
                        </nav>
                      )}
                    </div>
                    <h2 className="mb-2 text-base font-bold leading-tight sm:text-lg md:text-xl">
                      <Link
                        href={blogDetailHref(post)}
                        aria-label={`Read ${post.title}`}
                        className="text-[#188A31] transition-colors hover:text-[#03C35E]"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <div
                      className="blog-rich-content mb-3 line-clamp-2 text-sm leading-5 text-gray-600 sm:mb-4 sm:line-clamp-3 sm:leading-6"
                      dangerouslySetInnerHTML={{ __html: post.paragraph }}
                    />
                    <div className="mt-auto flex justify-end">
                      <Link
                        href={blogDetailHref(post)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#03C35E] px-4 py-2.5 text-xs font-semibold uppercase text-[#188A31] transition-colors hover:bg-[#03C35E] hover:text-white sm:px-6 sm:py-3"
                      >
                        Read More <FaArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>
                  ))}
            </div>

            <aside className="rounded-2xl border border-gray-100 bg-gray-50 p-5 md:p-6">
              <h2 className="mb-5 text-xl font-bold text-[#1a1a2e]">
                Recent Uploads
              </h2>
              <div className="flex flex-col gap-4">
                {recentPosts.map((post) => (
                    <Link
                      key={post.id}
                      href={blogDetailHref(post)}
                      aria-label={`Read ${post.title}`}
                      className="group flex items-start gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03C35E]"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-200">
                        <Image
                          src={post.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="line-clamp-2 text-sm font-semibold text-[#1a1a2e] transition-colors group-hover:text-[#188A31]">
                          {post.title}
                        </h3>
                        <time
                          dateTime={post.createdAt}
                          className="mt-1 block text-xs text-gray-500"
                        >
                          {new Date(post.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </time>
                      </div>
                    </Link>
                    ))}
                {recentPosts.length === 0 && (
                  <p className="text-sm text-gray-500">No recent posts.</p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
      <OurTrustedPartner content={data.hero?.partners} />
      <VehicleRentalServiceInIndiaSelector content={data.hero?.network} />
    </div>
  );
}
