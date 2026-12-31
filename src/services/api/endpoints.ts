/**
 * Centralized API endpoint definitions.
 * Import `endpoint` when calling `apiCall`.
 */
export const endpoint = {
  quote: "/api/QuoteApi/Quote",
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
