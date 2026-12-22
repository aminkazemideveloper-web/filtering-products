import { Search } from "lucide-react";
import type { ProductDTOType } from "../../../types/DTOTypes/product-DTO-type";

import { useProducts } from "../../../hooks/useProducts";

import FilteredProducts from "../FilteredProducts/FilteredProducts";

import ProductsList from "../ProductsList/ProductsList";

type Props = {
  products: ProductDTOType[];
};

function ProductLists({ products }: Props) {
  const {
    filteredProducts,
    search,
    brands,
    selectedBrands,
    toggleBrand,
    setSearch,
    setSort,
    sort,
    categories,
    selectedCategories,
    toggleCategory,
    maxPrice,
    setMaxPrice,
    clearFilters,
  } = useProducts({
    products,
  });

  return (
    <div className=" p-6 grid grid-cols-1  md:grid-cols-[auto_1fr] gap-4">
      <div className="bg-white rounded-lg shadow-lg max-h-screen p-6 sticky top-6 hidden lg:block">
        <FilteredProducts
          brands={brands}
          selectedBrands={selectedBrands}
          toggleBrand={toggleBrand}
          categories={categories}
          selectedCategories={selectedCategories}
          toggleCategory={toggleCategory}
          setMaxPrice={setMaxPrice}
          maxPrice={maxPrice}
          clearFilters={clearFilters}
        />
      </div>
      <div className="grid gap-6">
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between bg-white px-4 rounded-lg shadow-md py-4">
          <strong>amin kazemi</strong>
          <div className="flex items-center w-[min(20rem,100%-2rem)] gap-1 border border-gray-300 py-2 px-4 rounded-full focus-within:shadow-xl focus-within:border-primary transition-all">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجوی نام محصول"
              className="flex-1 outline-none border-none bg-transparent text-base text-text placeholder:text-xs placeholder:text-text-sub "
            />
            <Search size={16} className="text-text shrink-0 " />
          </div>
        </div>
        <div className=" bg-white rounded-lg shadow-lg py-8 px-4">
          <ProductsList
            filteredProducts={filteredProducts}
            setSort={setSort}
            sort={sort}
          />
        </div>
      </div>
    </div>
  );
}

export default ProductLists;
