import React from "react";

function EmptyError() {
  return (
    <div className="text-danger bg-slate-100 min-h-32 w-full border border-gray-300/40 p-6 flex items-center justify-center text-xl font-bold shadow-xl">
      محصولی یافت نشد
    </div>
  );
}

export default EmptyError;
