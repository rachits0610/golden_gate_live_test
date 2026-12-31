/**
 * Centralized API endpoint definitions.
 * Import `endpoint` when calling `apiCall`.
 */
export const endpoint = {
  quote: "/api/QuoteApi/Quote",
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
