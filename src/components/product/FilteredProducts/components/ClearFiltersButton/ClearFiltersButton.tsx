type Props = {
  clearFilters: () => void;
};

function ClearFiltersButton({ clearFilters }: Props) {
  return (
    <button
      onClick={clearFilters}
      className="px-4 py-2 bg-danger text-white text-sm font-medium hover:shadow-xl rounded-sm hover:bg-danger/20 hover:text-danger transition-colors border border-transparent hover:border-danger"
    >
      حذف تمامی فیلتر ها{" "}
    </button>
  );
}

export default ClearFiltersButton;
