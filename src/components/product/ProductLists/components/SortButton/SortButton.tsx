import clsx from "clsx";
import styles from "./SortButton.module.css";
type Props = {
  item: {
    id: number;
    label: string;
    value: string;
  };
  sort: string;
  setSort: (value: string) => void;
};

function SortButton({ item, sort, setSort }: Props) {
  return (
    <button
      onClick={() => setSort(item.value)}
      className={clsx(
        styles.button,
        "relative overflow-hidden border-none outline-none px-3 py-1 cursor-pointer rounded-sm flex items-center justify-center",
        sort === item.value && styles.active,
      )}
    >
      {item.label}
    </button>
  );
}

export default SortButton;
