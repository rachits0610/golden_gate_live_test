import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogDetail } from "@/components/blog/BlogDetail";
import { BLOG_POSTS, getBlogBySlug, type BlogPost } from "@/data/blogs";
import {
  apiCall,
  endpoint,
  type BlogListPayload,
  type BlogListResponse,
} from "@/services/api";

const BLOG_LIST_PAYLOAD: BlogListPayload = {
  pageIndex: 0,
  pageSize: 0,
  catId: 0,
};

async function getApiBlogListSlugs() {
  const response = await apiCall<BlogListResponse, BlogListPayload>(
    "POST",
    endpoint.blogList,
    BLOG_LIST_PAYLOAD,
    { showErrorToast: false }
  );

  return response.success && response.data
    ? response.data.data.list.map((blog) => blog.slug).filter(Boolean)
    : [];
}

export async function generateStaticParams() {
  const localSlugs = BLOG_POSTS.map((post) => post.slug);
  const apiSlugs = await getApiBlogListSlugs();

  return Array.from(new Set([...localSlugs, ...apiSlugs])).map((slug) => ({
    slug,
  }));
}

function getInitialBlogPost(slug: string): BlogPost {
  return (
    getBlogBySlug(slug) ?? {
      slug,
      title: "Loading article...",
      category: "Travel Guide",
      date: "",
      readTime: "",
      image: "/img/aboutus.jpg",
      excerpt: "",
      content: [],
      takeaways: [],
    }
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInitialBlogPost(slug);

  return {
    title: post.title,
    description: post.excerpt,
  };
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInitialBlogPost(slug);

  return <BlogDetail post={post} />;
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main>
      <Suspense fallback={null}>
        <BlogArticleContent params={params} />
      </Suspense>
    </main>
  );
}
