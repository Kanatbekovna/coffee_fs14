export interface IGetResponse {
  success: boolean;
  current_page: number;
  per_page: number;
  total_pages: number;
  total_items: number;
  data: OneProduct[];
}

export interface OneProduct {
  _id: number;
  name: string;
  image: string;
  price: number;
  createdAt: string;
  updatedAt: string;
}
