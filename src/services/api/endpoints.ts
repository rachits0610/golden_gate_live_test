/**
 * Centralized API endpoint definitions.
 * Import `endpoint` when calling `apiCall`.
 */
export const endpoint = {
  // Example endpoints — replace with the project's endpoints:
  // itemList: "ItemApi/ItemList",
  // itemDetail: "ItemApi/ItemDetail",
  // contactSubmit: "ContactApi/ContactUs",
} as const;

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
