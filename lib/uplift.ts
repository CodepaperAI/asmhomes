export type BlogStatus = "PUBLISH" | "DRAFT" | "ALL";

export type UpliftBlog = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string | null;
  status: BlogStatus;
  publishDate?: string | null;
  publishTime?: string | null;
  featuredImage?: string | null;
  categories?: string[];
  tags?: string[];
  seoScore?: number;
  createdAt?: string;
  updatedAt?: string;
  authorName?: string | null;
  authorUrl?: string | null;
  freshness?: {
    lastUpdatedAt?: string;
    ageDays?: number;
    needsRefresh?: boolean;
    freshnessThresholdDays?: number;
  };
  meta?: {
    seoTitle?: string;
    seoDescription?: string;
    focusKeyword?: string;
    keywords?: string[];
    ogTitle?: string;
    ogDescription?: string;
    ogType?: string;
    ogUrl?: string;
    ogSiteName?: string;
    ogLocale?: string;
    articleAuthor?: string;
    articleSection?: string;
    articleTags?: string[];
  };
  customFields?: {
    readingTime?: string;
    rating?: number;
    [key: string]: unknown;
  };
  analytics?: {
    contentQualityScore?: number;
    rankingPotential?: string;
    conversionPotential?: string;
    externalLinksCount?: number;
  };
};

type BlogListResponse = {
  success: boolean;
  data?: {
    blogs?: UpliftBlog[];
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
  error?: string;
};

type BlogDetailResponse = {
  success: boolean;
  data?: {
    blog?: UpliftBlog;
  };
  error?: string;
};

const API_ROOT = "https://api.upliftai.co/api/public/v1";
const REVALIDATE_SECONDS = 900;

function getToken() {
  const token = process.env.UPLIFTAI_TOKEN;

  if (!token) {
    throw new Error("Missing UPLIFTAI_TOKEN environment variable.");
  }

  return token;
}

async function readJson<T>(url: string) {
  let lastError: unknown;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        next: { revalidate: REVALIDATE_SECONDS },
      });

      if (!response.ok) {
        throw new Error(`UpliftAI request failed with ${response.status}`);
      }

      return (await response.json()) as T;
    } catch (error) {
      lastError = error;
      if (attempt < 3) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 350));
      }
    }
  }

  throw lastError;
}

export async function getBlogs({
  limit = 100,
  page = 1,
  status = "PUBLISH",
}: {
  limit?: number;
  page?: number;
  status?: BlogStatus;
} = {}) {
  const params = new URLSearchParams({
    limit: String(limit),
    page: String(page),
    status,
  });

  const payload = await readJson<BlogListResponse>(`${API_ROOT}/blogs?${params.toString()}`);

  if (!payload.success) {
    throw new Error(payload.error || "UpliftAI did not return a successful blog list response.");
  }

  return (payload.data?.blogs ?? [])
    .filter((blog) => blog.status === "PUBLISH")
    .sort((a, b) => getSortableDate(b) - getSortableDate(a));
}

export async function getBlog(slug: string) {
  const payload = await readJson<BlogDetailResponse>(`${API_ROOT}/blog/${encodeURIComponent(slug)}`);

  if (!payload.success || !payload.data?.blog) {
    throw new Error(payload.error || "Blog not found.");
  }

  return payload.data.blog;
}

function getSortableDate(blog: UpliftBlog) {
  const value = blog.publishDate || blog.updatedAt || blog.createdAt || "";
  const time = Date.parse(value);
  return Number.isNaN(time) ? 0 : time;
}
