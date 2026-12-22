import { useMemo } from "react";
import { useSearchParams } from "react-router";

import type { ProductDTOType } from "../types/DTOTypes/product-DTO-type";

type Props = {
  products: ProductDTOType[];
};

const DEFAULT_MAX_PRICE = 10000000;

export const useProducts = ({ products }: Props) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "newest";
  const selectedCategories = searchParams.getAll("category");
  const maxPrice = Number(searchParams.get("maxPrice")) || DEFAULT_MAX_PRICE;
  const selectedBrands = searchParams.getAll("brand");

  const categories = [...new Set(products.map((product) => product.category))];

  const brands = [
    ...new Set(products.map((item) => item.brand).filter(Boolean)),
  ];

  const updateQuery = (key: string, value: string) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      if (value !== "") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      return params;
    });
  };

  const toggleCategory = (category: string) => {

    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      const currentCategories = params.getAll("category");

      params.delete("category");

      const updateCategories = currentCategories.includes(category)
        ? currentCategories.filter((item) => item !== category)
        : [...currentCategories, category];

        
      updateCategories.forEach((item) => {
        params.append("category", item);
      });

      return params;
    });
  };

  const toggleBrand = (brand: string) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      const currentBrands = params.getAll("brand");

      params.delete("brand");

      const updateBrands = currentBrands.includes(brand)
        ? currentBrands.filter((item) => item !== brand)
        : [...currentBrands, brand];

      updateBrands.forEach((item) => {
        params.append("brand", item);
      });
      return params;
    });
  };

  const clearFilters = () => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      ["search", "category", "sort", "brand", "maxPrice"].forEach((key) => {
        params.delete(key);
      });
      return params;
    });
  };

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch =
        product.title.toLocaleLowerCase().trim().includes(normalizedSearch) ||
        (product.brand.toLocaleLowerCase().trim().includes(normalizedSearch) ??
          false);

      const matchesPrice = Number(product.price) <= maxPrice;

      const matchesBrand =
        selectedBrands.length === 0 ||
        (product.brand !== null && selectedBrands.includes(product.brand));

      const matchesCategory =
        selectedCategories.length === 0 ||
        (product.category !== null &&
          selectedCategories.includes(product.category));

      return matchesSearch && matchesPrice && matchesBrand && matchesCategory;
    });

    switch (sort) {
      case "cheapest":
        result.sort((a, b) => a.price - b.price);
        break;
      case "expensive":
        result.sort((a, b) => b.price - a.price);
        break;

      default:
        break;
    }

    return result;
  }, [products, sort, search, selectedBrands, maxPrice, selectedCategories]);

  return {
    filteredProducts,
    search,
    sort,
    maxPrice,
    selectedCategories,
    categories,
    toggleCategory,
    selectedBrands,
    toggleBrand,
    brands,
    setMaxPrice: (value: number) => updateQuery("maxPrice", String(value)),
    setSearch: (value: string) => updateQuery("search", value),
    setSort: (value: string) => updateQuery("sort", value),
    clearFilters,
  };
};
