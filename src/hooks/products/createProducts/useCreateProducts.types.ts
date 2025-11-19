export interface IPostResponse {
  success: boolean;
  current_page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
  data: IProduct;
}

export interface IProduct {
  name: string;
  image: string;
  price: number;
  _id?: number;
}
