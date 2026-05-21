"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { UpliftBlog } from "@/lib/uplift";
import { estimateReadingTime, formatDate, stripHtml } from "@/lib/format";
import { site } from "@/lib/site";

type BlogBrowserProps = {
  blogs: UpliftBlog[];
  loadError?: string | null;
};

export function BlogBrowser({ blogs, loadError }: BlogBrowserProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    return ["All", ...new Set(blogs.flatMap((blog) => blog.categories ?? []))];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return blogs.filter((blog) => {
      const inCategory = activeCategory === "All" || blog.categories?.includes(activeCategory);
      const searchable = [
        blog.title,
        blog.excerpt,
        blog.authorName,
        ...(blog.categories ?? []),
        ...(blog.tags ?? []),
        blog.meta?.focusKeyword,
        ...(blog.meta?.keywords ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return inCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [activeCategory, blogs, query]);

  function chooseCategory(category: string) {
    setActiveCategory(category);
    setQuery("");
  }

  return (
    <>
      <div className="section-heading">
        <div>
          <p className="section-kicker">Latest articles</p>
          <h2>Inspection guides from ASM</h2>
        </div>
        <div className="article-tools" aria-label="Article filters">
          <label className="search-label" htmlFor="blog-search">
            Search guides
          </label>
          <input
            id="blog-search"
            type="search"
            placeholder="Search by topic or service"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="category-row" aria-label="Article categories">
        {categories.map((category) => (
          <button
            className={`filter-button${category === activeCategory ? " is-active" : ""}`}
            type="button"
            key={category}
            onClick={() => chooseCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="status-line" role="status">
        {loadError ||
          (filteredBlogs.length
            ? `${filteredBlogs.length} published ${filteredBlogs.length === 1 ? "guide" : "guides"} available.`
            : "No guides match that search yet.")}
      </div>

      <div className="article-grid" aria-live="polite">
        {filteredBlogs.length ? (
          filteredBlogs.map((blog) => <BlogCard blog={blog} key={blog.id || blog.slug} />)
        ) : (
          <EmptyState loadError={Boolean(loadError)} onReset={() => chooseCategory("All")} />
        )}
      </div>
    </>
  );
}

function BlogCard({ blog }: { blog: UpliftBlog }) {
  const categories = (blog.categories ?? []).slice(0, 2);
  const tags = (blog.tags ?? []).slice(0, 3);
  const published = formatDate(blog.publishDate || blog.updatedAt || blog.createdAt);
  const readingTime = blog.customFields?.readingTime || estimateReadingTime(blog.content || blog.excerpt);
  const image = blog.featuredImage || site.fallbackImage;

  return (
    <article className="article-card">
      <Link href={`/${blog.slug}`} aria-label={`Read ${blog.title}`}>
        <img src={image} alt="" loading="lazy" />
        <div className="article-card-body">
          <div className="article-meta">
            {categories.map((category) => (
              <span className="article-pill" key={category}>
                {category}
              </span>
            ))}
            <span>{published}</span>
            <span>{readingTime}</span>
          </div>
          <h3>{blog.title}</h3>
          <p>{stripHtml(blog.excerpt)}</p>
          <div className="article-tags" aria-label="Article tags">
            {tags.map((tag) => (
              <span className="article-pill" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <span className="read-more">Read guide</span>
        </div>
      </Link>
    </article>
  );
}

function EmptyState({ loadError, onReset }: { loadError: boolean; onReset: () => void }) {
  return (
    <article className="article-card">
      <div className="article-card-body">
        <div className="article-meta">
          <span className="article-pill">ASM Blog</span>
        </div>
        <h3>{loadError ? "The article feed is temporarily unavailable." : "Try another inspection topic."}</h3>
        <p>
          ASM can still help with residential, commercial, pre-purchase, pre-listing, new construction, move-in, and
          annual maintenance inspections.
        </p>
        {loadError ? (
          <a className="button button-primary" href={site.url}>
            Contact ASM
          </a>
        ) : (
          <button className="filter-button" type="button" onClick={onReset}>
            View all guides
          </button>
        )}
      </div>
    </article>
  );
}
