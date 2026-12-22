import SortButton from "../ProductLists/components/SortButton/SortButton";

const sorts = [
  { id: 1, value: "newest", label: "جدیدترین" },
  { id: 2, value: "cheapest", label: "ارزانترین" },
  { id: 3, value: "expensive", label: "گرانترین" },
];

type Props = {
  sort: string;
  setSort: (value: string) => void;
};

function ProductsListHeader({ setSort, sort }: Props) {
  return (
    <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
      <h4 className="shrink-0">محصولات </h4>
      <div className="flex items-center gap-2 text-xs text-text pl-2">
        {sorts.map((item) => {
          return (
            <SortButton
              key={item.id}
              item={item}
              sort={sort}
              setSort={setSort}
            />
          );
        })}
      </div>
    </div>
  );
}

export default ProductsListHeader;
