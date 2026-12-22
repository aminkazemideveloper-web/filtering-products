import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../axios/requests/fetch-products";

export const useGetProductsQuery = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });
};
