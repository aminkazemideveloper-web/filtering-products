import { Link } from "react-router";
import AddToCart from "./components/AddToCart/AddToCart";
import styles from "./ProductCard2.module.css";

import clsx from "clsx";
import type { ProductDTOType } from "../../../types/DTOTypes/product-DTO-type";

type Props = {
  product: ProductDTOType;
};

function ProductCard2({ product }: Props) {
  return (
    <article className="relative isolate group/card bg-neutral-800  shadow-sm hover:shadow-lg transition-all aspect-4/5  max-w-[300px]">
      <div className={clsx(styles.glow, "absolute inset-0  -z-10")}></div>
      <div>
        <img
          src={product.image}
          alt={product.title.slice(0, 10)}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          width="250"
          height="250"
        />
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/12 py-2 w-[85%] flex flex-col opacity-0 group-hover/card:opacity-100   scale-75 group-hover/card:scale-100 duration-700 transition-all text-white items-center justify-center gap-2 z-50  bg-neutral-800/60 backdrop-blur-sm">
        <Link
          to={`/category/${product.category}`}
          className="text-xs font-normal px-4 py-1 bg-warning/10 backdrop-blur-lg text-warning border border-warning/80 rounded-full"
        >
          {product.category}
        </Link>
        <span className="text-xs font-normal">{product.brand}</span>
        <div className="flex items-center justify-center gap-2 pb-2">
          {product.size?.map((sizeItem: string) => (
            <span
              key={sizeItem}
              className="flex size-5 items-center justify-center  border border-neutral-600 text-[10px] font-medium text-white transition-colors hover:border-neutral-800 hover:bg-neutral-900 hover:text-white"
            >
              {sizeItem}
            </span>
          ))}
        </div>

        <div className="justify-self-center">
          <AddToCart />
        </div>
      </div>

      <div className="absolute bottom-0 bg-black/20 backdrop-blur-xs  px-2 py-1 w-full min-h-15 flex items-center justify-between">
        <div className="grid gap-1">
          <Link
            to={`/products/${product._id}`}
            className=" text-base text-white line-clamp-1 overflow-hidden font-bold tracking-tighter hover:text-primary transition-colors"
          >
            {product.title.slice(0, 15)}
          </Link>
          <p className="text-xs text-secondary/80  font-light line-clamp-1 overflow-hidden">
            {product.description}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <strong className="text-sm font-extrabold text-secondary group-hover/card:text-warning transition-colors duration-300">
            {product.price.toLocaleString("fa-IR")}
          </strong>
          <small className="text-[10px] font-extralight text-white">
            هزارتومن
          </small>
        </div>
      </div>
    </article>
  );
}

export default ProductCard2;
