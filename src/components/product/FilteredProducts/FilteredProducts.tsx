import { clsx } from "clsx";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import ClearFiltersButton from "./components/ClearFiltersButton/ClearFiltersButton";

type Props = {
  brands: string[];
  selectedBrands: string[];
  toggleBrand: (brand: string) => void;
  categories: string[];
  selectedCategories: string[];
  toggleCategory: (category: string) => void;
  maxPrice: number;
  setMaxPrice: (value: number) => void;
  clearFilters: () => void;
};

function FilteredProducts({
  brands,
  selectedBrands,
  toggleBrand,
  categories,
  selectedCategories,
  toggleCategory,
  maxPrice,
  setMaxPrice,
  clearFilters,
}: Props) {
  const [isShowBrands, setIsShowBrands] = useState(false);
  const [isShowCategories, setIsShowCategories] = useState(false);

  return (
    <div className="grid grid-rows-[1fr_auto] gap-1 min-w-48 h-full max-h-screen pb-10">
      <div className="grid content-start gap-6 ">
        <h4 className="font-bold text-base text-text pb-4 border-b border-gray-300">
          فیلتر محصولات
        </h4>
        <div className="relative isolate group/brand grid gap-1 ">
          <div
            className={clsx(
              "flex items-center justify-between p-2 bg-primary/20 rounded-lg",
              isShowBrands && "border-b border-gray-300 bg-warning text-white",
            )}
          >
            <span>برند ها</span>
            <button onClick={() => setIsShowBrands((prev) => !prev)}>
              <ChevronDown
                size={13}
                className={clsx(
                  "transition-all duration-300 delay-100",
                  isShowBrands ? "rotate-180" : "rotate-0",
                )}
              />
            </button>
          </div>
          {isShowBrands && (
            <ul className="  flex  flex-col items-start gap-2 ps-3 pbs-2 text-xs text-text  ">
              {brands.map((brand) => (
                <li key={brand}>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name={brand}
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                    />
                    <span>{brand}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative isolate group/brand grid gap-1 ">
          <div
            className={clsx(
              "flex items-center justify-between p-2 bg-primary/20 rounded-lg",
              isShowCategories &&
                "border-b border-gray-300 bg-warning text-white",
            )}
          >
            <span>دسته بندی ها</span>
            <button onClick={() => setIsShowCategories((prev) => !prev)}>
              <ChevronDown
                size={13}
                className={clsx(
                  "transition-all duration-300 delay-100",
                  isShowCategories ? "rotate-180" : "rotate-0",
                )}
              />
            </button>
          </div>
          {isShowCategories && (
            <ul className="  flex  flex-col items-start gap-2 ps-3 pbs-2 text-xs text-text  ">
              {categories.map((category) => (
                <li key={category}>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name={category}
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleCategory(category)}
                    />
                    <span>{category}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid gap-3">
          <span>بازه قیمت</span>
          <div className="grid">
            <input
              type="range"
              name="price"
              min={0}
              max={1000}
              step={100}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
            <div className="flex  items-center justify-between text-[10px] font-extralight text-text">
              <span>0</span>
              <span>1000</span>
            </div>
          </div>
        </div>
      </div>
      <ClearFiltersButton clearFilters={clearFilters} />
    </div>
  );
}

export default FilteredProducts;
