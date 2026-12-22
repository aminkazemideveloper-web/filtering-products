import "./App.css";
import ProductLists from "./components/product/ProductLists/ProductLists";

import { useGetProductsQuery } from "./services/api/queries/products-query";

function App() {
  const { data, isPending, isError, error } = useGetProductsQuery();

  if (isPending) {
    return <span>Loading ...</span>;
  }

  if (isError) {
    return <span>somethings went wrong {error.message}</span>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 bg-slate-200 min-h-screen">
      <ProductLists products={data.data} />
    </div>
  );
}

export default App;
