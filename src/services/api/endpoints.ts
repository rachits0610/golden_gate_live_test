/**
 * Centralized API endpoint definitions.
 * Import `endpoint` when calling `apiCall`.
 */
export const endpoint = {
  quote: "/api/QuoteApi/Quote",
  blogCategoryList: "/api/BlogApi/GetCategoryList",
  blogList: "/api/BlogApi/GetBlogList",
  blogDetailBySlug: "/api/BlogApi/GetBlogDetailBySlug",
  contactUs: "/api/ContactApi/ContactUs",
  mediaCategoryList: "/api/GalleryApi/MediaCategoryList",
  mediaList: "/api/GalleryApi/MediaList",
  mediaDetail: "/api/GalleryApi/MediaDetail",
} as const;

export interface QuotePayload {
  name: string;
  emailAddress: string;
  phoneNumber: string;
  checkIn: string;
  checkOut: string;
  roomSpace: string;
  guests: string;
  specialRequests: string;
}

export interface ContactUsPayload {
  name: string;
  phoneNumber: string;
  emailAddress: string;
  message: string;
}

export interface BlogCategoryItem {
  catId: number;
  catName: string;
}

export type BlogCategoryListResponse =
  | BlogCategoryItem[]
  | {
  data?: BlogCategoryItem[] | { list?: BlogCategoryItem[] };
  list?: BlogCategoryItem[];
  };

export interface BlogListPayload {
  pageIndex: number;
  pageSize: number;
  catId: number;
}

export interface BlogDetailPayload {
  blogSlug: string;
}

export interface BlogDetailItem {
  blogId: number;
  title: string;
  catName: string;
  description: string;
  image: string;
  altText: string | null;
  date: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
  };
  faqList: unknown[];
}

export interface BlogDetailResponse {
  meta: ApiMeta;
  data: BlogDetailItem[];
}

export interface BlogListItem {
  blogid: number;
  title: string;
  date: string;
  slug: string;
  imageUrl: string;
  altText: string;
  description: string;
}

export type BlogListResponse = PaginatedResponse<BlogListItem>;

export interface ApiMeta {
  status_code: number;
  status_message: string;
}

export interface PaginatedPayload {
  pageIndex: number;
  pageSize: number;
}

export interface PaginatedResponse<TItem> {
  meta: ApiMeta;
  data: {
    pageNo: number;
    noOfData: number;
    totalData: number;
    nextPageAvailable: boolean;
    list: TItem[];
  };
}

export interface MediaCategory {
  catId: number;
  catName: string;
}

export interface MediaCategoryListResponse {
  meta: ApiMeta;
  data: MediaCategory[];
}

export interface MediaListPayload extends PaginatedPayload {
  catId: number;
}

export interface MediaItem {
  mediaId: number;
  catId: number;
  catName: string;
  title: string;
  imageUrl: string | null;
  pdfUrl: string | null;
  date: string;
}

export type MediaListResponse = PaginatedResponse<MediaItem>;

export interface MediaDetailPayload {
  mediaId: number;
}

export interface MediaDetailResponse {
  meta: ApiMeta;
  data: MediaItem[];
}
