import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sanitizeBlogContent } from "@/lib/content";
import { estimateReadingTime, formatDate, stripHtml } from "@/lib/format";
import { site } from "@/lib/site";
import { getBlog, getBlogs } from "@/lib/uplift";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const revalidate = 900;

export async function generateStaticParams() {
  try {
    const blogs = await getBlogs({ limit: 100, status: "PUBLISH" });
    return blogs.map((blog) => ({ slug: blog.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const blog = await getBlog(slug);
    const title = blog.meta?.seoTitle || blog.title;
    const description = blog.meta?.seoDescription || stripHtml(blog.excerpt);
    const image = blog.featuredImage || site.fallbackImage;

    return {
      title,
      description,
      alternates: {
        canonical: `/${blog.slug}`,
      },
      openGraph: {
        type: "article",
        title: blog.meta?.ogTitle || title,
        description: blog.meta?.ogDescription || description,
        url: `${site.blogUrl}${blog.slug}`,
        images: [{ url: image }],
        publishedTime: blog.publishDate || blog.createdAt,
        modifiedTime: blog.updatedAt,
        authors: blog.authorName ? [blog.authorName] : [site.name],
        section: blog.categories?.[0],
        tags: blog.tags,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
    };
  } catch {
    return {
      title: "Inspection Guide",
    };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  let blog;

  try {
    blog = await getBlog(slug);
  } catch {
    notFound();
  }

  const published = formatDate(blog.publishDate || blog.updatedAt || blog.createdAt);
  const readingTime = blog.customFields?.readingTime || estimateReadingTime(blog.content);
  const image = blog.featuredImage || site.fallbackImage;
  const author = blog.authorName || site.name;
  const sanitizedContent = sanitizeBlogContent(blog.content);
  const description = blog.meta?.seoDescription || stripHtml(blog.excerpt);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description,
    image,
    datePublished: blog.publishDate || blog.createdAt,
    dateModified: blog.updatedAt || blog.publishDate,
    author: {
      "@type": "Person",
      name: author,
      url: blog.authorUrl || site.url,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: site.logo,
      },
    },
    mainEntityOfPage: `${site.blogUrl}${blog.slug}`,
    keywords: blog.meta?.keywords || blog.tags,
  };

  return (
    <main className="article-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <div className="section-inner">
        <Link className="back-link" href="/#latest-guides">
          Back to all guides
        </Link>
        <article className="article-detail">
          <img className="article-hero-image" src={image} alt="" />
          <header className="article-header">
            <div className="article-meta">
              {(blog.categories ?? []).map((category) => (
                <span className="article-pill" key={category}>
                  {category}
                </span>
              ))}
              <span>{published}</span>
              <span>{readingTime}</span>
              <span>By {author}</span>
            </div>
            <h1>{blog.title}</h1>
            <p>{stripHtml(blog.excerpt)}</p>
          </header>
          <div className="article-body">
            <div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
            <aside className="article-cta">
              <h3>Need this checked in person?</h3>
              <p>Schedule a certified ASM inspection and get a photo-rich same-day PDF report for your property decision.</p>
              <div className="hero-actions">
                <a className="button button-secondary" href={site.phoneHref}>
                  Call {site.phone}
                </a>
                <a className="button button-secondary" href={site.url}>
                  Book online
                </a>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </main>
  );
}
