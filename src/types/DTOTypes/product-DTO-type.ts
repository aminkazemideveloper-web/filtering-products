export type ProductDTOType = {
  _id: number;
  title: string;
  category: string;
  brand: string;
  description: string;
  size: string[] | null;
  discountedPrice: number;
  image: string;
  isNew: boolean;
  oldPrice: string | null;
  price: number;
  rating: number;
  stock: number;
  type: string;
};


