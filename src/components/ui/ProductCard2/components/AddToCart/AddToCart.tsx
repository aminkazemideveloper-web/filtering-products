"use client";

import { Plus } from "lucide-react";

export default function AddToCart() {
  return (
    <button
      type="button"
      className="flex w-full max-w-50 items-center justify-center cursor-pointer gap-2  bg-black py-2 px-3 text-xs  text-white transition-all duration-300 hover:bg-primary active:scale-[0.98]"
    >
      افزودن به سبد خرید
      <Plus />
    </button>
  );
}
