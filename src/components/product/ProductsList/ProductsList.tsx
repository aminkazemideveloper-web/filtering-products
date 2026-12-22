import type { ProductDTOType } from "../../../types/DTOTypes/product-DTO-type";
import EmptyError from "../../ui/EmptyError/EmptyError";
import ProductCard2 from "../../ui/ProductCard2/ProductCard2";
import ProductsListHeader from "../ProductsListHeader/ProductsListHeader";

type Props = {
  filteredProducts: ProductDTOType[];
  sort: string;
  setSort: (value: string) => void;
};

function ProductsList({ filteredProducts, setSort, sort }: Props) {
  return (
    <div className=" grid gap-8">
      <ProductsListHeader setSort={setSort} sort={sort} />
      {filteredProducts.length === 0 ? (
        <EmptyError />
      ) : (
        <ul className="grid grid-cols-2 md:grid-cols-3   gap-4 md:gap-6 ">
          {filteredProducts.map((product) => (
            <li key={product._id}>
              <ProductCard2 product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ProductsList;
