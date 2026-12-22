import type { ProductDTOType } from "../../../../types/DTOTypes/product-DTO-type";
import { apiRequest } from "../instance";

export type ResultFetchType = {
  currentPage: number;

  data: ProductDTOType[];
  perPage: number;

  totalPages: number;
  totalProducts: number;
};

export const fetchProducts = async (): Promise<ResultFetchType> => {
  const res = await apiRequest.get("/products");

  if (res.status !== 200) {
    throw new Error("خطایی در دریافت اطلاعات بوجود آمده است");
  }

  return res.data;
};
